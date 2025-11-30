import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-champagne via-background to-rose/20" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-soft delay-300" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-left">
            <div className="space-y-4">
              <span className="inline-block text-sm font-medium text-primary tracking-wider uppercase animate-fade-in-up">
                Est. 2012
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {t('hero.title')}
              </h1>
              <p className="font-elegant text-xl md:text-2xl text-muted-foreground italic">
                {t('hero.subtitle')}
              </p>
            </div>
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              {t('hero.description')}
            </p>
            <Link to="/products">
              <Button size="lg" className="group gap-2 text-base px-8">
                {t('hero.cta')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Images */}
          <div className="relative h-[500px] lg:h-[600px] animate-fade-in-right">
            <div className="absolute top-0 right-0 w-64 md:w-80 h-80 md:h-96 rounded-2xl overflow-hidden elegant-shadow-lg animate-float">
              <img
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop"
                alt="Evening dress"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-56 md:w-72 h-72 md:h-80 rounded-2xl overflow-hidden elegant-shadow-lg animate-float delay-200">
              <img
                src="https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&h=500&fit=crop"
                alt="Traditional dress"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-sm rounded-full p-6 elegant-shadow animate-scale-in delay-500">
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-primary">14+</span>
                <p className="text-xs text-muted-foreground mt-1">{t('stats.experience')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
