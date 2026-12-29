// Logos del carrusel del inicio que corresponden a cada servicio. La página
// del servicio y su landing leen esta misma lista (ServiceTechLogos).
// Las claves de SERVICE_TECH_LOGOS son los slugs de src/models/services.ts.
import microsoft from "@/assets/logos/microsoft.png";
import google from "@/assets/logos/google.png";
import outlook from "@/assets/logos/outlook.png";
import gmail from "@/assets/logos/gmail.png";
import onedrive from "@/assets/logos/onedrive.png";
import googledrive from "@/assets/logos/googledrive.png";
import teams from "@/assets/logos/teams.png";
import cloudflare from "@/assets/logos/cloudflare.png";
import hostinger from "@/assets/logos/hostinger.png";
import nicchile from "@/assets/logos/nicchile.png";
import slack from "@/assets/logos/slack.png";
import googlemeet from "@/assets/logos/googlemeet.png";
import trello from "@/assets/logos/trello.png";
import clickup from "@/assets/logos/clickup.png";
import n8n from "@/assets/logos/n8n.png";
import powerbi from "@/assets/logos/powerbi.png";
import odoo from "@/assets/logos/odoo.png";
import hubspot from "@/assets/logos/hubspot.png";
import authenticator from "@/assets/logos/authenticator.png";
import jira from "@/assets/logos/jira.png";
import github from "@/assets/logos/github.png";
import gitlab from "@/assets/logos/gitlab.png";
import hp from "@/assets/logos/hp.png";
import lenovo from "@/assets/logos/lenovo.png";
import brother from "@/assets/logos/brother.png";
import epson from "@/assets/logos/epson.png";
import windows11 from "@/assets/logos/windows11.png";
import azure from "@/assets/cloud/azure.png";
import googlecloud from "@/assets/cloud/googlecloud.png";
import oracle from "@/assets/cloud/oracle.png";
import aws from "@/assets/cloud/aws.png";
import winserver from "@/assets/logos/winserver.png";
import linux from "@/assets/logos/linux.png";
import wordpress from "@/assets/logos/wordpress.png";
import html5 from "@/assets/logos/html5.png";
import css3 from "@/assets/logos/css3.png";
import javascript from "@/assets/logos/javascript.png";
import react from "@/assets/logos/react.png";
import laravel from "@/assets/logos/laravel.png";
import php from "@/assets/logos/php.png";
import angular from "@/assets/logos/angular.png";
import vue from "@/assets/logos/vue.png";
import nodejs from "@/assets/logos/nodejs.png";
import python from "@/assets/logos/python.png";
import java from "@/assets/logos/java.png";
import csharp from "@/assets/logos/csharp.png";
import aspnetmvc from "@/assets/logos/aspnetmvc.png";
import postgresql from "@/assets/logos/postgresql.png";
import mysql from "@/assets/logos/mysql.png";
import sqlserver from "@/assets/logos/sqlserver.png";
import docker from "@/assets/logos/docker.png";
import transbank from "@/assets/logos/transbank.png";
import mercadopago from "@/assets/logos/mercadopago.png";
import flow from "@/assets/logos/flow.png";
import fintoc from "@/assets/logos/fintoc.png";
import norton from "@/assets/logos/norton.png";
import anci from "@/assets/logos/anci.png";
import chatgpt from "@/assets/logos/chatgpt.png";
import claude from "@/assets/logos/claude.png";
import gemini from "@/assets/logos/gemini.png";
import notebooklm from "@/assets/logos/notebooklm.png";
import googlelabs from "@/assets/logos/googlelabs.png";
import mcp from "@/assets/logos/mcp.png";
import manychat from "@/assets/logos/manychat.png";
import elevenlabs from "@/assets/logos/elevenlabs.png";
import heygen from "@/assets/logos/heygen.png";
import calendly from "@/assets/logos/calendly.png";
import salesforce from "@/assets/logos/salesforce.png";
import sap from "@/assets/logos/sap.png";
import softland from "@/assets/logos/softland.png";
import excel from "@/assets/logos/excel.png";
import spark from "@/assets/logos/spark.png";
import canva from "@/assets/logos/canva.png";
import capcut from "@/assets/logos/capcut.png";
import systeme from "@/assets/logos/systeme.png";
import googleworkspace from "@/assets/logos/googleworkspace.png";
import googledocs from "@/assets/logos/googledocs.png";
import googlesheets from "@/assets/logos/googlesheets.png";
import googleslides from "@/assets/logos/googleslides.png";
import chromebook from "@/assets/logos/chromebook.png";
import microsoft365 from "@/assets/logos/microsoft365.png";
import word from "@/assets/logos/word.png";
import powerpoint from "@/assets/logos/powerpoint.png";
import sharepoint from "@/assets/logos/sharepoint.png";
import copilot from "@/assets/logos/copilot.png";
import apple from "@/assets/logos/apple.png";
import meta from "@/assets/logos/meta.png";
import googleads from "@/assets/logos/googleads.png";
import planner from "@/assets/logos/planner.png";

export interface TechLogo {
  src: string;
  alt: string;
}

export interface TechLogoGroup {
  label: string;
  logos: TechLogo[];
}

const LOGOS = {
  microsoft: { src: microsoft, alt: "Microsoft" },
  google: { src: google, alt: "Google" },
  outlook: { src: outlook, alt: "Outlook" },
  gmail: { src: gmail, alt: "Gmail" },
  onedrive: { src: onedrive, alt: "OneDrive" },
  googledrive: { src: googledrive, alt: "Google Drive" },
  teams: { src: teams, alt: "Microsoft Teams" },
  cloudflare: { src: cloudflare, alt: "Cloudflare" },
  hostinger: { src: hostinger, alt: "Hostinger" },
  nicchile: { src: nicchile, alt: "NIC Chile" },
  slack: { src: slack, alt: "Slack" },
  googlemeet: { src: googlemeet, alt: "Google Meet" },
  trello: { src: trello, alt: "Trello" },
  clickup: { src: clickup, alt: "ClickUp" },
  n8n: { src: n8n, alt: "n8n" },
  powerbi: { src: powerbi, alt: "Power BI" },
  odoo: { src: odoo, alt: "Odoo ERP" },
  hubspot: { src: hubspot, alt: "HubSpot" },
  authenticator: { src: authenticator, alt: "Microsoft Authenticator" },
  jira: { src: jira, alt: "Jira" },
  github: { src: github, alt: "GitHub" },
  gitlab: { src: gitlab, alt: "GitLab" },
  hp: { src: hp, alt: "HP" },
  lenovo: { src: lenovo, alt: "Lenovo" },
  brother: { src: brother, alt: "Brother" },
  epson: { src: epson, alt: "Epson" },
  windows11: { src: windows11, alt: "Windows 11 Pro" },
  azure: { src: azure, alt: "Microsoft Azure" },
  googlecloud: { src: googlecloud, alt: "Google Cloud" },
  oracle: { src: oracle, alt: "Oracle" },
  aws: { src: aws, alt: "AWS" },
  winserver: { src: winserver, alt: "Windows Server" },
  linux: { src: linux, alt: "Linux" },
  wordpress: { src: wordpress, alt: "WordPress" },
  html5: { src: html5, alt: "HTML5" },
  css3: { src: css3, alt: "CSS3" },
  javascript: { src: javascript, alt: "JavaScript" },
  react: { src: react, alt: "React" },
  laravel: { src: laravel, alt: "Laravel" },
  php: { src: php, alt: "PHP" },
  angular: { src: angular, alt: "Angular" },
  vue: { src: vue, alt: "Vue.js" },
  nodejs: { src: nodejs, alt: "Node.js" },
  python: { src: python, alt: "Python" },
  java: { src: java, alt: "Java" },
  csharp: { src: csharp, alt: "C#" },
  aspnetmvc: { src: aspnetmvc, alt: "ASP.NET MVC" },
  postgresql: { src: postgresql, alt: "PostgreSQL" },
  mysql: { src: mysql, alt: "MySQL" },
  sqlserver: { src: sqlserver, alt: "SQL Server" },
  docker: { src: docker, alt: "Docker" },
  transbank: { src: transbank, alt: "Transbank" },
  mercadopago: { src: mercadopago, alt: "Mercado Pago" },
  flow: { src: flow, alt: "Flow" },
  fintoc: { src: fintoc, alt: "Fintoc" },
  norton: { src: norton, alt: "Norton" },
  anci: { src: anci, alt: "ANCI" },
  chatgpt: { src: chatgpt, alt: "ChatGPT" },
  claude: { src: claude, alt: "Claude" },
  gemini: { src: gemini, alt: "Gemini" },
  notebooklm: { src: notebooklm, alt: "NotebookLM" },
  googlelabs: { src: googlelabs, alt: "Google Labs" },
  mcp: { src: mcp, alt: "Model Context Protocol" },
  manychat: { src: manychat, alt: "ManyChat" },
  elevenlabs: { src: elevenlabs, alt: "ElevenLabs" },
  heygen: { src: heygen, alt: "HeyGen" },
  calendly: { src: calendly, alt: "Calendly" },
  salesforce: { src: salesforce, alt: "Salesforce" },
  sap: { src: sap, alt: "SAP" },
  softland: { src: softland, alt: "Softland ERP" },
  excel: { src: excel, alt: "Excel" },
  spark: { src: spark, alt: "Apache Spark" },
  canva: { src: canva, alt: "Canva" },
  capcut: { src: capcut, alt: "CapCut" },
  systeme: { src: systeme, alt: "Systeme" },
  googleworkspace: { src: googleworkspace, alt: "Google Workspace" },
  googledocs: { src: googledocs, alt: "Google Docs" },
  googlesheets: { src: googlesheets, alt: "Google Sheets" },
  googleslides: { src: googleslides, alt: "Google Slides" },
  chromebook: { src: chromebook, alt: "Chromebook" },
  microsoft365: { src: microsoft365, alt: "Microsoft 365" },
  word: { src: word, alt: "Word" },
  powerpoint: { src: powerpoint, alt: "PowerPoint" },
  sharepoint: { src: sharepoint, alt: "SharePoint" },
  copilot: { src: copilot, alt: "Microsoft Copilot" },
  apple: { src: apple, alt: "Apple" },
  meta: { src: meta, alt: "Meta" },
  googleads: { src: googleads, alt: "Google Ads" },
  planner: { src: planner, alt: "Microsoft Planner" },
} satisfies Record<string, TechLogo>;

export const SERVICE_TECH_LOGOS: Record<string, TechLogoGroup[]> = {
  "ecosistemas-de-trabajo": [
    {
      label: "Ecosistema Google",
      logos: [LOGOS.googleworkspace, LOGOS.gmail, LOGOS.googledrive, LOGOS.googledocs, LOGOS.googlesheets, LOGOS.googleslides, LOGOS.googlemeet, LOGOS.gemini],
    },
    {
      label: "Ecosistema Microsoft",
      logos: [LOGOS.microsoft365, LOGOS.outlook, LOGOS.onedrive, LOGOS.sharepoint, LOGOS.word, LOGOS.excel, LOGOS.powerpoint, LOGOS.teams, LOGOS.planner, LOGOS.copilot],
    },
    {
      label: "Equipos",
      logos: [LOGOS.windows11, LOGOS.apple, LOGOS.chromebook, LOGOS.hp, LOGOS.lenovo],
    },
  ],
  "estrategia-comercial": [
    {
      label: "Imagen, contenido y web",
      logos: [LOGOS.canva, LOGOS.capcut, LOGOS.chatgpt, LOGOS.google, LOGOS.wordpress, LOGOS.systeme],
    },
    {
      label: "Cuentas publicitarias",
      logos: [LOGOS.meta, LOGOS.googleads],
    },
    {
      label: "CRM y ventas",
      logos: [LOGOS.hubspot, LOGOS.salesforce, LOGOS.manychat, LOGOS.calendly, LOGOS.googlemeet],
    },
    {
      label: "Medios de pago",
      logos: [LOGOS.transbank, LOGOS.mercadopago, LOGOS.flow, LOGOS.fintoc],
    },
  ],
  "arquitectura-ti": [
    {
      label: "Plataformas que ordenamos y configuramos",
      logos: [LOGOS.microsoft365, LOGOS.googleworkspace, LOGOS.outlook, LOGOS.gmail, LOGOS.onedrive, LOGOS.sharepoint, LOGOS.googledrive, LOGOS.teams, LOGOS.cloudflare, LOGOS.hostinger, LOGOS.nicchile],
    },
  ],
  "transformacion-digital": [
    {
      label: "Herramientas para digitalizar tu operación",
      logos: [LOGOS.microsoft, LOGOS.google, LOGOS.teams, LOGOS.slack, LOGOS.googlemeet, LOGOS.trello, LOGOS.clickup, LOGOS.n8n, LOGOS.powerbi, LOGOS.odoo, LOGOS.hubspot, LOGOS.authenticator],
    },
  ],
  "direccion-ti": [
    {
      label: "Herramientas para coordinar al equipo TI",
      logos: [LOGOS.jira, LOGOS.clickup, LOGOS.trello, LOGOS.slack, LOGOS.teams, LOGOS.github, LOGOS.gitlab, LOGOS.microsoft, LOGOS.google, LOGOS.powerbi],
    },
  ],
  "optimizacion-costos-ti": [
    {
      label: "Equipos y licencias que revisamos",
      logos: [LOGOS.hp, LOGOS.lenovo, LOGOS.brother, LOGOS.epson, LOGOS.windows11, LOGOS.microsoft, LOGOS.google],
    },
    {
      label: "Nube e infraestructura",
      logos: [LOGOS.azure, LOGOS.googlecloud, LOGOS.oracle, LOGOS.aws, LOGOS.cloudflare, LOGOS.winserver, LOGOS.linux],
    },
  ],
  "presencia-digital": [
    {
      label: "Tecnologías para construir y publicar tu sitio",
      logos: [LOGOS.wordpress, LOGOS.html5, LOGOS.css3, LOGOS.javascript, LOGOS.react, LOGOS.laravel, LOGOS.php, LOGOS.cloudflare, LOGOS.hostinger, LOGOS.nicchile, LOGOS.google, LOGOS.gmail],
    },
  ],
  "desarrollo-software": [
    {
      label: "Desarrollo",
      logos: [LOGOS.react, LOGOS.angular, LOGOS.vue, LOGOS.nodejs, LOGOS.javascript, LOGOS.laravel, LOGOS.php, LOGOS.python, LOGOS.java, LOGOS.csharp, LOGOS.aspnetmvc],
    },
    {
      label: "Datos y despliegue",
      logos: [LOGOS.postgresql, LOGOS.mysql, LOGOS.sqlserver, LOGOS.docker, LOGOS.github, LOGOS.gitlab],
    },
    {
      label: "Medios de pago que integramos",
      logos: [LOGOS.transbank, LOGOS.mercadopago, LOGOS.flow, LOGOS.fintoc],
    },
  ],
  "ciberseguridad": [
    {
      label: "Herramientas y organismos de referencia",
      logos: [LOGOS.authenticator, LOGOS.norton, LOGOS.cloudflare, LOGOS.microsoft, LOGOS.winserver, LOGOS.linux, LOGOS.github, LOGOS.gitlab, LOGOS.anci],
    },
  ],
  "vigilancia-innovacion": [
    {
      label: "Ecosistemas y fuentes que seguimos",
      logos: [LOGOS.chatgpt, LOGOS.claude, LOGOS.gemini, LOGOS.notebooklm, LOGOS.googlelabs, LOGOS.mcp, LOGOS.azure, LOGOS.googlecloud, LOGOS.aws, LOGOS.anci],
    },
  ],
  "ia-corporativa": [
    {
      label: "Modelos y asistentes",
      logos: [LOGOS.chatgpt, LOGOS.claude, LOGOS.gemini, LOGOS.notebooklm, LOGOS.mcp],
    },
    {
      label: "Automatización, voz e imagen",
      logos: [LOGOS.n8n, LOGOS.manychat, LOGOS.elevenlabs, LOGOS.heygen, LOGOS.calendly, LOGOS.hubspot],
    },
  ],
  "integracion-plataformas": [
    {
      label: "Plataformas que conectamos",
      logos: [LOGOS.salesforce, LOGOS.hubspot, LOGOS.sap, LOGOS.odoo, LOGOS.softland, LOGOS.excel, LOGOS.n8n],
    },
    {
      label: "Bases de datos",
      logos: [LOGOS.sqlserver, LOGOS.postgresql, LOGOS.mysql, LOGOS.oracle],
    },
    {
      label: "Medios de pago",
      logos: [LOGOS.transbank, LOGOS.mercadopago, LOGOS.flow, LOGOS.fintoc],
    },
  ],
  "automatizacion-procesos": [
    {
      label: "Herramientas que automatizamos y conectamos",
      logos: [LOGOS.n8n, LOGOS.manychat, LOGOS.microsoft, LOGOS.excel, LOGOS.outlook, LOGOS.gmail, LOGOS.googledrive, LOGOS.slack, LOGOS.calendly, LOGOS.hubspot, LOGOS.odoo, LOGOS.softland],
    },
  ],
  "dashboards-kpi": [
    {
      label: "Visualización",
      logos: [LOGOS.powerbi, LOGOS.google, LOGOS.excel],
    },
    {
      label: "Fuentes de datos que conectamos",
      logos: [LOGOS.sqlserver, LOGOS.postgresql, LOGOS.mysql, LOGOS.oracle, LOGOS.googlecloud, LOGOS.spark, LOGOS.odoo, LOGOS.sap, LOGOS.softland],
    },
  ],
};
