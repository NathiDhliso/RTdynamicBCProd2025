import React from 'react';
import { Link } from 'react-router-dom';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { CTA } from '@/lib/site';

const NotFoundPage: React.FC = () => {
  const consultationLink = useConsultationLink();

  return (
    <section className="wrap page-intro">
      <h1 className="max-w-[11em]">We could not find that page</h1>
      <p className="lead mt-8">The link may be old or mistyped. You can start again from the home page.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/" className="btn">Go to the home page</Link>
        <Link to={consultationLink()} className="btn btn-outline">{CTA.consultation}</Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
