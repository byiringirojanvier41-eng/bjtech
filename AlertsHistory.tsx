import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, MapPin, Phone, Car } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AlertsHistory() {
  const { data: alerts = [], isLoading } = trpc.accidents.getAllAlerts.useQuery(undefined, {
    refetchInterval: 10000,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="text-center">Loading accident history...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="container mx-auto">
        {/* Navigation */}
        <div className="flex gap-2 mb-8">
          <a href="/" className="no-underline">
            <Button variant="outline" className="gap-2">
              Back to Dashboard
            </Button>
          </a>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Accident Alerts History</h1>
          <p className="text-slate-600">All recorded accident alerts and emergency events</p>
        </div>

        {/* Alerts List */}
        {alerts.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12 text-muted-foreground">
                <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No accident alerts recorded</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className="hover:shadow-lg transition-shadow border-l-4 border-l-red-500">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="h-5 w-5" />
                        {alert.vehicle?.vehicleOwner || "Unknown Vehicle"}
                      </CardTitle>
                      <CardDescription>
                        {new Date(alert.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                    <Badge variant="destructive">Accident Alert</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Vehicle Details */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-slate-900">Vehicle Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4 text-slate-600" />
                          <div>
                            <p className="text-muted-foreground">Type of Car</p>
                            <p className="font-bold">{alert.vehicle?.typeOfCar || "N/A"}</p>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Plate Number</span>
                          <span className="font-mono font-bold">{alert.vehicle?.plateNumber || "N/A"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Driver Details */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-slate-900">Driver Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Driver Name</span>
                          <span className="font-bold">{alert.vehicle?.driverName || "N/A"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-slate-600" />
                          <div>
                            <p className="text-muted-foreground">Driver Phone Number</p>
                            <p className="font-bold">{alert.vehicle?.driverPhoneNumber || "N/A"}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Location Details */}
                    <div className="md:col-span-2 space-y-3">
                      <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Accident Location
                      </h3>
                      <div className="bg-slate-50 p-3 rounded space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Latitude</span>
                          <span className="font-mono">{alert.latitude}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Longitude</span>
                          <span className="font-mono">{alert.longitude}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Coordinates</span>
                          <a
                            href={`https://maps.google.com/?q=${alert.latitude},${alert.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline font-mono"
                          >
                            View on Map
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Alert Message */}
                    {alert.alertMessage && (
                      <div className="md:col-span-2 space-y-3">
                        <h3 className="font-semibold text-slate-900">Alert Message</h3>
                        <div className="bg-red-50 p-3 rounded text-sm text-slate-700 border border-red-200">
                          {alert.alertMessage}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
