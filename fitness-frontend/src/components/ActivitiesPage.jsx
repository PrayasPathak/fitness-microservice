import Box from "@mui/material/Box";
import ActivityForm from "./ActivityForm";
import ActivityList from "./ActivityList";

const ActivitiesPage = () => {
  return (
    <Box sx={{ p: 2, border: "1px dashed grey" }}>
      <ActivityForm onActivityAdded={() => window.location.reload()} />
      <ActivityList />
    </Box>
  );
};
export default ActivitiesPage;
