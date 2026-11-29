import "./style.css";
import { obtenirIncidencies } from "./services/incidenciesService.js";
import { Llistat } from "./components/Llistat.js";

const app = document.querySelector("#app");

app.innerHTML = Llistat(obtenirIncidencies());