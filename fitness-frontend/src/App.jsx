import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { logout, setCredentials } from "./store/auth.slice";
import ActivitiesPage from "./components/ActivitiesPage";
import ActivityDetail from "./components/ActivityDetail";
const App = () => {
  const { token, tokenData, logIn, logOut, isAuthenticated } =
    useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, dispatch]);

  return (
    <Router>
      {!token ? (
        <Button variant="contained" onClick={() => logIn()}>
          Login
        </Button>
      ) : (
        <div>
          <Box component="section" sx={{ p: 2, border: "1px dashed grey" }}>
            <Button
              variant="contained"
              onClick={() => {
                logOut();
                dispatch(logout());
              }}
              color="error"
            >
              Logout
            </Button>
            <Routes>
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/activities/:id" element={<ActivityDetail />} />
              <Route
                path="/"
                element={
                  token ? (
                    <Navigate to="/activities" />
                  ) : (
                    <div>Please login</div>
                  )
                }
              />
            </Routes>
          </Box>
        </div>
      )}
    </Router>
  );
};
export default App;
