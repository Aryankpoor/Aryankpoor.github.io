# Portfolio forwarding

The Email Routing Worker forwards mail for contact@aryankap.com to a verified Gmail address. It allows five forwarding attempts per SMTP envelope sender per rolling ten minutes. A rejected attempt does not extend that window. A forwarding error still counts. Senders using different envelope addresses have separate counters.

Deploy with Wrangler from this directory. Set FORWARD_TO as a Worker secret and verify the same address in Cloudflare Email Routing. Route contact@aryankap.com to this Worker and disable catch-all. Set up the DNS zone and confirm the forwarding route before publishing the portfolio contact link.
