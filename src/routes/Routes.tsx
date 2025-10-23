import Loading from '@/components/ui/Loading';
import ScrollToTop from '@/components/utils/ScrollToTop';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

const Home = lazy(() => import('@/pages/Home/Home'));
const About = lazy(() => import('@/pages/About/About'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const Router = () => {
  return (
    <Suspense fallback={<Loading />}> 
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
 
export default Router;
