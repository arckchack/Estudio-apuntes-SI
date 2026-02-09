
import { StudyQuestion } from './types';

export const QUESTIONS: StudyQuestion[] = [
  {
    id: 1,
    title: "Denegación total de tráfico saliente",
    context: "Estando en el terminal del Web Server, ¿cuál sería el comando para denegar todo el tráfico que sale del Web Server hacia cualquier destino?",
    reasoning: "Utilizamos la cadena OUTPUT porque el tráfico se origina en el servidor actual y sale hacia afuera. El objetivo es prohibir el envío, por lo que usamos el target DROP. Se puede aplicar como una regla específica o cambiando la política por defecto.",
    command: "iptables -A OUTPUT -j DROP",
    concepts: ["OUTPUT", "DROP"]
  },
  {
    id: 2,
    title: "Bloqueo de IP específica entrante",
    context: "El administrador decide que el PC1 no debe recibir ningún tipo de comunicación desde el Server (192.168.1.20) de la misma LAN. Estando en el terminal de PC1, ¿qué comando usarías para bloquear específicamente el tráfico entrante?",
    reasoning: "Usamos la cadena INPUT porque el tráfico viene de fuera hacia nuestro PC1. Especificamos el origen con el flag '-s' (source) y la dirección IP del servidor. El target DROP descarta el paquete silenciosamente.",
    command: "iptables -A INPUT -s 192.168.1.20 -j DROP",
    concepts: ["INPUT", "DROP", "SOURCE (-s)"]
  },
  {
    id: 3,
    title: "Rechazo con mensaje de respuesta",
    context: "¿Y si queremos que, al rechazarlos, el PC1 envíe un mensaje de respuesta al emisor informando que la conexión no es posible?",
    reasoning: "A diferencia de DROP (que ignora el paquete), REJECT corta la comunicación pero envía de vuelta un mensaje ICMP de error (Destination Port Unreachable) al emisor. Esto es útil para que el emisor sepa que su conexión fue bloqueada activamente.",
    command: "iptables -A INPUT -s 192.168.1.20 -j REJECT",
    concepts: ["INPUT", "REJECT", "ICMP Feedback"]
  },
  {
    id: 4,
    title: "Bloqueo de PING (ICMP) específico",
    context: "Quieres que el Mail Server deje de responder a los pings que le envía el Edge Router (200.0.0.1) para evitar rastreos. ¿Qué comando pondrías en el Mail Server?",
    reasoning: "Debemos filtrar por protocolo usando '-p icmp'. Específicamente, el ping es un 'echo-request'. Bloqueamos el tráfico entrante (INPUT) que provenga de la IP 200.0.0.1 con el target DROP para no responder al escaneo.",
    command: "iptables -A INPUT -p icmp --icmp-type echo-request -s 200.0.0.1 -j DROP",
    concepts: ["INPUT", "ICMP", "PROTOCOL (-p)", "DROP"]
  }
];

export const GLOSSARY = [
  { term: "INPUT", desc: "Cadena para paquetes que entran a nuestro sistema." },
  { term: "OUTPUT", desc: "Cadena para paquetes que se originan y salen de nuestro sistema." },
  { term: "DROP", desc: "Descarta el paquete sin enviar respuesta al emisor." },
  { term: "REJECT", desc: "Descarta el paquete y envía un mensaje de error al emisor." },
  { term: "ICMP", desc: "Protocolo de control utilizado por herramientas como 'ping'." }
];
