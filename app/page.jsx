
import StatCard from "../components/Dashboard/Statecard";
import RecentProjects from "../components/Dashboard/RecentProjects";

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-slate-500">
          Here's what's happening with your business today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
<StatCard
  title="Total Projects"
  value="12"
  icon="📁"
  color="bg-purple-100 text-purple-600"
  change="+12%"
/>
<StatCard
  title="Total Clients"
  value="08"
  icon="👥"
  color="bg-blue-100 text-blue-600"
  change="+8%"
/>

<StatCard
  title="Completed Tasks"
  value="24"
  icon="✅"
  color="bg-emerald-100 text-emerald-600"
  change="+15%"
/>

<StatCard
  title="Total Earnings"
  value="$4,500"
  icon="💰"
  color="bg-amber-100 text-amber-600"
  change="+20%"
/>

  

  

 
      </div>
       <RecentProjects />
    </div>
    
  );
}
