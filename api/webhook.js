
export default async function handler(req, res) {
  if (req.method === "POST") {
    console.log("Webhook recebido!");

    const event = req.body;

    if (event.type === "checkout.session.completed") {
      console.log("Pagamento aprovado!");
      // Aqui você vai liberar o produto depois
    }

    return res.status(200).json({ received: true });
  }

  res.status(405).end();
}
