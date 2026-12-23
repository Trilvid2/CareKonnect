import { Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import ComingSoon from './pages/ComingSoon';
import Landing from './pages/Landing';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

/** Route table follows the design inventory (34 screens). Built so far: P1 and P6. */
export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="caregivers" element={<ComingSoon screen="P2" title="Search results" />} />
        <Route path="caregivers/:id" element={<ComingSoon screen="P3" title="Caregiver profile" />} />
        <Route path="homecare/:city" element={<ComingSoon screen="P4" title="Home care by city" />} />
        <Route path="trust" element={<ComingSoon screen="P5" title="How verification works" />} />
        <Route path="legal/:page" element={<ComingSoon screen="P7" title="Legal" />} />
        <Route path="app/*" element={<ComingSoon screen="F1 to F12" title="Family app" />} />
        <Route path="caregiver/*" element={<ComingSoon screen="C1 to C10" title="Caregiver app" />} />
        <Route path="admin/*" element={<ComingSoon screen="A1 to A6" title="Admin console" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}