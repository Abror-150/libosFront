import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, Users, Award, Heart, Scissors, Star } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  const milestones = [
    {
      icon: Calendar,
      title: '2012',
      description: {
        uz: 'Hilola Atelier tashkil etildi',
        ru: 'Основание Hilola Atelier',
        en: 'Hilola Atelier was founded',
      },
    },
    {
      icon: Users,
      title: '10,000+',
      description: {
        uz: 'Mamnun mijozlar',
        ru: 'Довольных клиентов',
        en: 'Happy clients served',
      },
    },
    {
      icon: Scissors,
      title: '8',
      description: {
        uz: '4 tikuvchi + 4 shogird',
        ru: '4 мастера + 4 ученика',
        en: '4 tailors + 4 apprentices',
      },
    },
    {
      icon: Award,
      title: '3',
      description: {
        uz: 'Brend hamkorlar',
        ru: 'Партнёрских брендов',
        en: 'Partner brands',
      },
    },
  ];

  const { language } = useLanguage();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            {t('about.title')}
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="animate-fade-in-left">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden elegant-shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=750&fit=crop"
                alt="Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-6 animate-fade-in-right">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Est. 2012
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                {t('about.story')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.description')}
              </p>
            </div>
            <div className="pt-4">
              <h3 className="font-display text-xl font-semibold mb-3">
                {t('about.team')}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.teamDescription')}
              </p>
            </div>
            <div className="pt-4">
              <h3 className="font-display text-xl font-semibold mb-3">
                {t('about.mission')}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.missionDescription')}
              </p>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="text-center p-6 bg-card rounded-xl elegant-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary/10 mb-4">
                <milestone.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">
                {milestone.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {milestone.description[language]}
              </p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mt-20 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-12 animate-fade-in-up">
            {language === 'uz'
              ? 'Bizning qadriyatlarimiz'
              : language === 'ru'
              ? 'Наши ценности'
              : 'Our Values'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: {
                  uz: 'Sifat',
                  ru: 'Качество',
                  en: 'Quality',
                },
                description: {
                  uz: "Har bir tikishda yuqori sifatni ta'minlaymiz",
                  ru: 'Обеспечиваем высокое качество в каждом шве',
                  en: 'We ensure high quality in every stitch',
                },
              },
              {
                icon: Star,
                title: {
                  uz: 'Tajriba',
                  ru: 'Опыт',
                  en: 'Experience',
                },
                description: {
                  uz: '14 yillik tajriba va professional yondashuv',
                  ru: '14 лет опыта и профессиональный подход',
                  en: '14 years of experience and professional approach',
                },
              },
              {
                icon: Users,
                title: {
                  uz: 'Ishonch',
                  ru: 'Доверие',
                  en: 'Trust',
                },
                description: {
                  uz: '10,000+ mijozning ishonchi',
                  ru: 'Доверие более 10 000 клиентов',
                  en: 'Trusted by 10,000+ clients',
                },
              },
            ].map((value, index) => (
              <div
                key={index}
                className="p-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  {value.title[language]}
                </h3>
                <p className="text-muted-foreground">
                  {value.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
