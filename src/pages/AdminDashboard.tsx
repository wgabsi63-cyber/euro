import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { DriverManagement } from "@/components/DriverManagement";
import { DeliveryStatistics } from "@/components/DeliveryStatistics";
import { useToast } from "@/hooks/use-toast";
import {
  Truck,
  LogOut,
  Search,
  Filter,
  RefreshCw,
  Eye,
  UserCheck,
  StickyNote,
  Loader2,
  Package,
  Clock,
  CheckCircle2,
  Home,
  Users,
  BarChart3,
} from "lucide-react";

type DeliveryStatus = "en_attente" | "en_cours" | "livre";

interface DeliveryRequest {
  id: string;
  client_name: string;
  client_phone: string;
  client_email: string | null;
  pickup_address: string;
  delivery_address: string;
  item_type: string;
  item_size: string | null;
  item_weight: string | null;
  requested_date: string;
  requested_time: string | null;
  status: DeliveryStatus;
  assigned_driver_id: string | null;
  client_notes: string | null;
  internal_notes: string | null;
  tracking_number: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

interface Driver {
  id: string;
  full_name: string;
  phone: string;
  is_active: boolean;
}

const AdminDashboard = () => {
  const { user, isLoading: authLoading, isStaff, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState("requests");
  const [requests, setRequests] = useState<DeliveryRequest[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedRequest, setSelectedRequest] = useState<DeliveryRequest | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [internalNote, setInternalNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Check authentication and authorization
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/admin");
    }
  }, [user, authLoading, navigate]);

  // Fetch data
  useEffect(() => {
    if (user && isStaff) {
      fetchRequests();
      fetchDrivers();
    }
  }, [user, isStaff]);

  const fetchRequests = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("delivery_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      console.error("Error fetching requests:", error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les demandes",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDrivers = async () => {
    try {
      const { data, error } = await supabase
        .from("drivers")
        .select("*")
        .eq("is_active", true)
        .order("full_name");

      if (error) throw error;
      setDrivers(data || []);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    }
  };

  const updateStatus = async (requestId: string, newStatus: DeliveryStatus) => {
    setIsSaving(true);
    try {
      const updateData: Partial<DeliveryRequest> = {
        status: newStatus,
        ...(newStatus === "livre" ? { completed_at: new Date().toISOString() } : {}),
      };

      const { error } = await supabase
        .from("delivery_requests")
        .update(updateData)
        .eq("id", requestId);

      if (error) throw error;

      setRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, ...updateData } : r))
      );

      if (selectedRequest?.id === requestId) {
        setSelectedRequest((prev) => (prev ? { ...prev, ...updateData } : null));
      }

      toast({ title: "Statut mis à jour" });
    } catch (error) {
      console.error("Error updating status:", error);
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const assignDriver = async (requestId: string, driverId: string) => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("delivery_requests")
        .update({
          assigned_driver_id: driverId,
          status: "en_cours" as DeliveryStatus,
        })
        .eq("id", requestId);

      if (error) throw error;

      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? { ...r, assigned_driver_id: driverId, status: "en_cours" as DeliveryStatus }
            : r
        )
      );

      if (selectedRequest?.id === requestId) {
        setSelectedRequest((prev) =>
          prev
            ? { ...prev, assigned_driver_id: driverId, status: "en_cours" as DeliveryStatus }
            : null
        );
      }

      toast({ title: "Chauffeur assigné" });
    } catch (error) {
      console.error("Error assigning driver:", error);
      toast({
        title: "Erreur",
        description: "Impossible d'assigner le chauffeur",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const saveInternalNotes = async (requestId: string) => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("delivery_requests")
        .update({ internal_notes: internalNote })
        .eq("id", requestId);

      if (error) throw error;

      setRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, internal_notes: internalNote } : r))
      );

      if (selectedRequest?.id === requestId) {
        setSelectedRequest((prev) =>
          prev ? { ...prev, internal_notes: internalNote } : null
        );
      }

      toast({ title: "Notes sauvegardées" });
    } catch (error) {
      console.error("Error saving notes:", error);
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder les notes",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/admin");
  };

  const openDetail = (request: DeliveryRequest) => {
    setSelectedRequest(request);
    setInternalNote(request.internal_notes || "");
    setIsDetailOpen(true);
  };

  // Filter requests
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.tracking_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.pickup_address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.delivery_address.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || request.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Stats
  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "en_attente").length,
    inProgress: requests.filter((r) => r.status === "en_cours").length,
    delivered: requests.filter((r) => r.status === "livre").length,
  };

  const getDriverName = (driverId: string | null) => {
    if (!driverId) return "Non assigné";
    const driver = drivers.find((d) => d.id === driverId);
    return driver?.full_name || "Inconnu";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (!isStaff) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Accès refusé</h1>
          <p className="text-muted-foreground mb-6">
            Vous n'avez pas les autorisations nécessaires pour accéder à cette page.
            Contactez un administrateur si vous pensez que c'est une erreur.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/">
              <Button variant="outline">
                <Home className="w-4 h-4 mr-2" />
                Accueil
              </Button>
            </Link>
            <Button onClick={handleLogout} variant="default">
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-primary-foreground">
                  ExpressLivraison
                </span>
                <span className="text-primary-foreground/60 text-sm block">
                  Tableau de bord
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="text-primary-foreground/70 hover:text-primary-foreground text-sm"
              >
                Voir le site
              </Link>
              <Button onClick={handleLogout} variant="heroOutline" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="requests" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Demandes
            </TabsTrigger>
            <TabsTrigger value="drivers" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Chauffeurs
            </TabsTrigger>
            <TabsTrigger value="statistics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Statistiques
            </TabsTrigger>
          </TabsList>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                    <p className="text-sm text-muted-foreground">Total</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
                    <p className="text-sm text-muted-foreground">En attente</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Truck className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.inProgress}</p>
                    <p className="text-sm text-muted-foreground">En cours</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.delivered}</p>
                    <p className="text-sm text-muted-foreground">Livrées</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher par nom, n° suivi, adresse..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="flex gap-4">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="en_attente">En attente</SelectItem>
                      <SelectItem value="en_cours">En cours</SelectItem>
                      <SelectItem value="livre">Livrées</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" onClick={fetchRequests} disabled={isLoading}>
                    <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                    Actualiser
                  </Button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : filteredRequests.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Aucune demande trouvée</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>N° Suivi</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead className="hidden md:table-cell">Date demandée</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead className="hidden lg:table-cell">Chauffeur</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-mono text-sm">
                            {request.tracking_number}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{request.client_name}</p>
                              <p className="text-sm text-muted-foreground">
                                {request.client_phone}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {formatDate(request.requested_date)}
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={request.status} />
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {getDriverName(request.assigned_driver_id)}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" onClick={() => openDetail(request)}>
                              <Eye className="w-4 h-4 mr-1" />
                              Détails
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Drivers Tab */}
          <TabsContent value="drivers">
            <DriverManagement />
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="statistics">
            <DeliveryStatistics />
          </TabsContent>
        </Tabs>
      </main>

      {/* Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedRequest && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-accent" />
                  Demande {selectedRequest.tracking_number}
                </DialogTitle>
                <DialogDescription>
                  Créée le {formatDate(selectedRequest.created_at)}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Statut actuel</p>
                    <StatusBadge status={selectedRequest.status} />
                  </div>
                  <Select
                    value={selectedRequest.status}
                    onValueChange={(value) =>
                      updateStatus(selectedRequest.id, value as DeliveryStatus)
                    }
                    disabled={isSaving}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en_attente">En attente</SelectItem>
                      <SelectItem value="en_cours">En cours</SelectItem>
                      <SelectItem value="livre">Livré</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Client Info */}
                <div className="bg-secondary rounded-lg p-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-accent" />
                    Informations client
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Nom:</span>
                      <p className="font-medium">{selectedRequest.client_name}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Téléphone:</span>
                      <p className="font-medium">{selectedRequest.client_phone}</p>
                    </div>
                    {selectedRequest.client_email && (
                      <div className="sm:col-span-2">
                        <span className="text-muted-foreground">Email:</span>
                        <p className="font-medium">{selectedRequest.client_email}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Addresses */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Adresse de collecte</p>
                    <p className="text-sm bg-secondary rounded-lg p-3">
                      {selectedRequest.pickup_address}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Adresse de livraison</p>
                    <p className="text-sm bg-secondary rounded-lg p-3">
                      {selectedRequest.delivery_address}
                    </p>
                  </div>
                </div>

                {/* Package Details */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Type:</span>
                    <p className="font-medium">{selectedRequest.item_type}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Dimensions:</span>
                    <p className="font-medium">{selectedRequest.item_size || "Non spécifié"}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Poids:</span>
                    <p className="font-medium">{selectedRequest.item_weight || "Non spécifié"}</p>
                  </div>
                </div>

                {/* Client Notes */}
                {selectedRequest.client_notes && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Notes du client</p>
                    <p className="text-sm bg-secondary rounded-lg p-3">
                      {selectedRequest.client_notes}
                    </p>
                  </div>
                )}

                {/* Driver Assignment */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Chauffeur assigné
                  </p>
                  <Select
                    value={selectedRequest.assigned_driver_id || "unassigned"}
                    onValueChange={(value) => {
                      if (value !== "unassigned") {
                        assignDriver(selectedRequest.id, value);
                      }
                    }}
                    disabled={isSaving}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un chauffeur" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned" disabled>
                        Non assigné
                      </SelectItem>
                      {drivers.map((driver) => (
                        <SelectItem key={driver.id} value={driver.id}>
                          {driver.full_name} - {driver.phone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Internal Notes */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                    <StickyNote className="w-4 h-4" />
                    Notes internes
                  </p>
                  <Textarea
                    value={internalNote}
                    onChange={(e) => setInternalNote(e.target.value)}
                    placeholder="Ajouter des notes internes..."
                    rows={3}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => saveInternalNotes(selectedRequest.id)}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                    Sauvegarder les notes
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
