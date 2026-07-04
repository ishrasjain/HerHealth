import { useSearchParams } from "react-router-dom";

import PeriodTracker from "./PeriodTracker";
import MoodTracker from "./moodTracker";
import WaterTracker from "./WaterTracker";
import JournalTracker from "./JournalTracker";


const FeatureTabs = () => {
const [searchParams] = useSearchParams();

const activeTab = searchParams.get("tab") || "period";

  return (

    <div className="mx-auto mt-14 max-w-7xl px-8">

        {activeTab === "period" && <PeriodTracker />}
{activeTab === "mood" && <MoodTracker />}
{activeTab === "water" && <WaterTracker />}
{activeTab === "journal" && <JournalTracker />}

      </div>

   

  );

};

export default FeatureTabs;