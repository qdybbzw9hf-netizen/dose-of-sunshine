import { PageLayout } from "@/components/PageLayout";
import { Header } from "@/components/Header";
import { DailyAffirmation } from "@/components/DailyAffirmation";
import { MoodTracker } from "@/components/MoodTracker";
import { BreathingExercise } from "@/components/BreathingExercise";
import { WellnessReminders } from "@/components/WellnessReminders";
import { GratitudeJournal } from "@/components/GratitudeJournal";
import { QuickActions } from "@/components/QuickActions";
import { StreakCard } from "@/components/StreakCard";
import { DailyChallenges } from "@/components/DailyChallenges";

const Index = () => {
  return (
    <PageLayout>
      <Header />
      
      <main className="space-y-6 animate-fade-in">
        {/* Daily Affirmation Hero */}
        <DailyAffirmation />

        {/* Quick Actions */}
        <QuickActions />

        {/* Streak Card */}
        <StreakCard />

        {/* Two column layout for mood and breathing */}
        <div className="grid md:grid-cols-2 gap-6">
          <MoodTracker />
          <BreathingExercise />
        </div>

        {/* Daily Challenges */}
        <DailyChallenges />

        {/* Wellness Reminders */}
        <WellnessReminders />

        {/* Gratitude Journal */}
        <GratitudeJournal />
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-sm text-muted-foreground">
        <p>Take care of yourself today 💚</p>
      </footer>
    </PageLayout>
  );
};

export default Index;
