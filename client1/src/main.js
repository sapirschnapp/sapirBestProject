import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue/dist/bootstrap-vue.css";
import FontAwesomeIcon from "../fontawesome-icons";

const app = createApp(App)
  .component("FontAwesomeIcon", FontAwesomeIcon)
  .use(router)
  .use(store)
  .mount("#app");
