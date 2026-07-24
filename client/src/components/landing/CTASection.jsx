import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section, Button } from '../ui';

export function CTASection() {
  const navigate = useNavigate();

  return (
    <Section background="brand" className="py-20 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Ready to see your score?
        </h2>
        <p className="mt-4 text-lg text-brand-100">
          It takes about a minute, and your resume isn't stored anywhere after your session ends.
        </p>
        <Button
          size="lg"
          variant="secondary"
          icon={ArrowRight}
          iconPosition="right"
          className="mt-8"
          onClick={() => navigate('/analyze')}
        >
          Analyze my resume
        </Button>
      </div>
    </Section>
  );
}