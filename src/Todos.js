import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useState, useContext } from "react";
import { todocontext } from "./context/todoscontext";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
export default function Todo({ tt, handlcheckclick }) {
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showUpdateAlert, setShowUpdateAlert] = useState(false);
  const [inputDetails, setInputDetails] = useState({
    title: tt.title,
    details: tt.details,
  });
  function handleUpdateconfirm() {
    const updatedtodo = todols.map((t) => {
      if (t.id == tt.id) {
        return {
          ...t,
          title: inputDetails.title,
          details: inputDetails.details,
        };
      } else {
        return t;
      }
    });
    setTodols(updatedtodo);
    setShowUpdateAlert(false);
    localStorage.setItem("todos", JSON.stringify(updatedtodo));
  }
  function handlecloseU() {
    setShowUpdateAlert(false);
  }
  function handleUpdateclick() {
    setShowUpdateAlert(true);
  }
  function handledeleteconfirm() {
    const updatedtodo = todols.filter((t) => {
      if (t.id == tt.id) {
        return false;
      }
      return true;
    });
    setTodols(updatedtodo);
    localStorage.setItem("todos", JSON.stringify(updatedtodo));
  }
  function handleclosed() {
    setShowDeleteAlert(false);
  }
  function handledeleteclick() {
    setShowDeleteAlert(true);
  }
  function checkclick() {
    const updatedtodo = todols.map((t) => {
      if (t.id == tt.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodols(updatedtodo);
    localStorage.setItem("todos", JSON.stringify(updatedtodo));
  }
  const { todols, setTodols } = useContext(todocontext);
  return (
    <>
      {/* dialog*/}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteAlert}
        onClose={handleclosed}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل انت متاكد من رغبتك في حذف المهمة"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن قرار الحذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleclosed}>اغلاق</Button>
          <Button autoFocus onClick={handledeleteconfirm}>
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateAlert}
        onClose={handlecloseU}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"تعديل المهمة"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة"
            type="email"
            fullWidth
            variant="standard"
            value={inputDetails.title}
            onChange={(e) => {
              setInputDetails({ ...inputDetails, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            type="email"
            fullWidth
            variant="standard"
            value={inputDetails.details}
            onChange={(d) => {
              setInputDetails({ ...inputDetails, details: d.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handlecloseU}>اغلاق</Button>
          <Button autoFocus onClick={handleUpdateconfirm}>
            تعديل المهمة
          </Button>
        </DialogActions>
      </Dialog>
      <Card
        className="todocard"
        style={{
          marginTop: "10px",
          backgroundColor: "blue",
          color: "white",
          padding: "none",
          minWidth: 275,
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography variant="h5" sx={{ textAlign: "right" }}>
                {tt.title}
              </Typography>
              <Typography variant="h6" sx={{ textAlign: "right" }}>
                {tt.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <IconButton
                onClick={() => {
                  checkclick();
                }}
                className="iconbutton"
                aria-label="done"
                style={{
                  backgroundColor: tt.isCompleted ? "#8bc34a" : "white",
                  color: tt.isCompleted ? "white" : "#8bc34a",
                  border: "solid #8bc34a 3px ",
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                onClick={handleUpdateclick}
                className="iconbutton"
                aria-label="done"
                style={{
                  backgroundColor: "white",
                  color: "#3a6296ff",
                  border: "solid #3a6296ff 3px ",
                }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                onClick={handledeleteclick}
                className="iconbutton"
                aria-label="done"
                style={{
                  backgroundColor: "white",
                  color: "#d62e2eff",
                  border: "solid #d62e2eff 3px ",
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
