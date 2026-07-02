import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AudioProvider } from './components/AudioContext';
import { DiaryProvider } from './components/DiaryContext';
import { RequireNickname, RedirectIfOnboarded } from './routes';
import Login from './pages/Login';
import Home from './pages/Home';
import Module1Awareness from './pages/Module1_Awareness';
import Module2ProblemSolve from './pages/Module2_ProblemSolve';
import Module3Relaxation from './pages/Module3_Relaxation';
import Module4Review from './pages/Module4_Review';

export default function App() {
  return (
    <AudioProvider>
      <DiaryProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/login"
              element={
                <RedirectIfOnboarded>
                  <Login />
                </RedirectIfOnboarded>
              }
            />
            <Route
              path="/"
              element={
                <RequireNickname>
                  <Home />
                </RequireNickname>
              }
            />
            <Route
              path="/awareness"
              element={
                <RequireNickname>
                  <Module1Awareness />
                </RequireNickname>
              }
            />
            <Route
              path="/solve"
              element={
                <RequireNickname>
                  <Module2ProblemSolve />
                </RequireNickname>
              }
            />
            <Route
              path="/relax"
              element={
                <RequireNickname>
                  <Module3Relaxation />
                </RequireNickname>
              }
            />
            <Route
              path="/review"
              element={
                <RequireNickname>
                  <Module4Review />
                </RequireNickname>
              }
            />
            <Route path="*" element={<RequireNickname><Home /></RequireNickname>} />
          </Routes>
        </BrowserRouter>
      </DiaryProvider>
    </AudioProvider>
  );
}
