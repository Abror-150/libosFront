import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, Users, Scissors, Award } from 'lucide-react';

const StatsSection = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Calendar,
      value: '14+',
      label: t('stats.experience'),
    },
    {
      icon: Users,
      value: '10,000+',
      label: t('stats.clients'),
    },
    {
      icon: Scissors,
      value: '8',
      label: t('stats.employees'),
    },
    {
      icon: Award,
      value: '3',
      label: t('stats.brands'),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary/10 mb-4">
                <stat.icon className="h-7 w-7 text-primary" />
              </div>
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
