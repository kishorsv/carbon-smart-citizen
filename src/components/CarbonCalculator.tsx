import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Leaf, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";

const ENERGY_EMISSION_FACTOR = 0.92;
const VEHICLE_EMISSION_FACTOR = 2.31;
const WASTE_EMISSION_FACTOR = 1.10;

interface EmissionData {
  name: string;
  value: number;
  color: string;
}

const CarbonCalculator = () => {
  const [energy, setEnergy] = useState<string>("100");
  const [distance, setDistance] = useState<string>("50");
  const [waste, setWaste] = useState<string>("20");

  const [carbonFromEnergy, setCarbonFromEnergy] = useState(0);
  const [carbonFromVehicle, setCarbonFromVehicle] = useState(0);
  const [carbonFromWaste, setCarbonFromWaste] = useState(0);
  const [totalCarbon, setTotalCarbon] = useState(0);

  useEffect(() => {
    const energyVal = parseFloat(energy) || 0;
    const distanceVal = parseFloat(distance) || 0;
    const wasteVal = parseFloat(waste) || 0;

    const energyEmission = energyVal * ENERGY_EMISSION_FACTOR;
    const vehicleEmission = distanceVal * VEHICLE_EMISSION_FACTOR;
    const wasteEmission = wasteVal * WASTE_EMISSION_FACTOR;
    const total = energyEmission + vehicleEmission + wasteEmission;

    setCarbonFromEnergy(energyEmission);
    setCarbonFromVehicle(vehicleEmission);
    setCarbonFromWaste(wasteEmission);
    setTotalCarbon(total);
  }, [energy, distance, waste]);

  const totalKg = totalCarbon / 1000;

  const chartData: EmissionData[] = [
    { name: "Energy", value: carbonFromEnergy, color: "hsl(var(--chart-1))" },
    { name: "Vehicle", value: carbonFromVehicle, color: "hsl(var(--chart-2))" },
    { name: "Waste", value: carbonFromWaste, color: "hsl(var(--chart-3))" },
  ];

  const sortedEmissions = [...chartData].sort((a, b) => b.value - a.value);
  const maxEmission = sortedEmissions[0];
  const midEmission = sortedEmissions[1];
  const minEmission = sortedEmissions[2];

  const getFeedback = () => {
    if (totalKg < 5) {
      return {
        icon: <CheckCircle2 className="w-5 h-5" />,
        message: "Great job! Your carbon footprint is low.",
        color: "text-primary",
        bgColor: "bg-primary/10",
      };
    } else if (totalKg <= 10) {
      return {
        icon: <AlertTriangle className="w-5 h-5" />,
        message: "Moderate footprint. Try saving energy or reducing waste.",
        color: "text-accent",
        bgColor: "bg-accent/10",
      };
    } else {
      return {
        icon: <TrendingUp className="w-5 h-5" />,
        message: "High footprint. Consider renewable energy and eco-friendly transport.",
        color: "text-destructive",
        bgColor: "bg-destructive/10",
      };
    }
  };

  const feedback = getFeedback();

  return (
    <div className="min-h-screen bg-gradient-soft p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-eco rounded-2xl shadow-elevated">
              <Leaf className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-eco bg-clip-text text-transparent">
              Smart City Carbon Tracker
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Calculate and visualize your environmental impact across energy, transportation, and waste management
          </p>
        </div>

        {/* Input Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-elevated hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-1" />
                Energy Usage
              </CardTitle>
              <CardDescription>Monthly consumption in kWh</CardDescription>
            </CardHeader>
            <CardContent>
              <Label htmlFor="energy">Kilowatt Hours (kWh)</Label>
              <Input
                id="energy"
                type="number"
                value={energy}
                onChange={(e) => setEnergy(e.target.value)}
                className="mt-2"
                placeholder="100"
              />
              <p className="text-sm text-muted-foreground mt-2">
                {carbonFromEnergy.toFixed(2)} g CO₂
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-elevated hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                Vehicle Travel
              </CardTitle>
              <CardDescription>Distance traveled in kilometers</CardDescription>
            </CardHeader>
            <CardContent>
              <Label htmlFor="distance">Distance (km)</Label>
              <Input
                id="distance"
                type="number"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="mt-2"
                placeholder="50"
              />
              <p className="text-sm text-muted-foreground mt-2">
                {carbonFromVehicle.toFixed(2)} g CO₂
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-elevated hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-3" />
                Waste Generated
              </CardTitle>
              <CardDescription>Total waste in kilograms</CardDescription>
            </CardHeader>
            <CardContent>
              <Label htmlFor="waste">Weight (kg)</Label>
              <Input
                id="waste"
                type="number"
                value={waste}
                onChange={(e) => setWaste(e.target.value)}
                className="mt-2"
                placeholder="20"
              />
              <p className="text-sm text-muted-foreground mt-2">
                {carbonFromWaste.toFixed(2)} g CO₂
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Total Footprint */}
          <Card className="shadow-elevated bg-gradient-eco">
            <CardHeader>
              <CardTitle className="text-primary-foreground">Total Carbon Footprint</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-5xl font-bold text-primary-foreground">
                {totalKg.toFixed(2)}
                <span className="text-2xl ml-2">kg CO₂</span>
              </div>
              <div className="text-primary-foreground/80">
                {totalCarbon.toFixed(2)} grams total
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card className="shadow-elevated">
            <CardHeader>
              <CardTitle>Environmental Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`flex items-start gap-3 p-4 rounded-lg ${feedback.bgColor}`}>
                <div className={feedback.color}>{feedback.icon}</div>
                <p className={`${feedback.color} font-medium`}>{feedback.message}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card className="shadow-elevated">
          <CardHeader>
            <CardTitle>Emission Breakdown</CardTitle>
            <CardDescription>Compare carbon emissions across all categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--foreground))" />
                <YAxis stroke="hsl(var(--foreground))" label={{ value: 'CO₂ (grams)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                  formatter={(value: number) => [`${value.toFixed(2)} g CO₂`, "Emission"]}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Emission Comparison */}
        <Card className="shadow-elevated">
          <CardHeader>
            <CardTitle>Emission Source Ranking</CardTitle>
            <CardDescription>Identify your highest impact areas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/10">
              <div className="flex items-center gap-3">
                <div className="text-destructive text-2xl">🔺</div>
                <div>
                  <p className="font-semibold text-destructive">Maximum Emission</p>
                  <p className="text-sm text-muted-foreground">{maxEmission.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-destructive">{maxEmission.value.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">g CO₂</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-accent/10">
              <div className="flex items-center gap-3">
                <div className="text-accent-foreground text-2xl">⚖️</div>
                <div>
                  <p className="font-semibold">Moderate Emission</p>
                  <p className="text-sm text-muted-foreground">{midEmission.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{midEmission.value.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">g CO₂</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10">
              <div className="flex items-center gap-3">
                <div className="text-primary text-2xl">🔹</div>
                <div>
                  <p className="font-semibold text-primary">Minimum Emission</p>
                  <p className="text-sm text-muted-foreground">{minEmission.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{minEmission.value.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">g CO₂</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CarbonCalculator;
