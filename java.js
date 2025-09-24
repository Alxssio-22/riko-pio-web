document.addEventListener('DOMContentLoaded', () => {
    const quantityInputs = document.querySelectorAll('.quantity-input');
    const orderTableBody = document.getElementById('order-table-body');
    const totalPriceElement = document.getElementById('total-price');
    const placeOrderBtn = document.getElementById('place-order-btn');
    const phoneInput = document.getElementById('phone');

    function updateOrderSummary() {
        let total = 0;
        let orderDetails = [];
        orderTableBody.innerHTML = ''; // Limpia la tabla antes de actualizar

        quantityInputs.forEach(input => {
            const quantity = parseInt(input.value);
            const name = input.dataset.name;
            const price = parseFloat(input.dataset.price);

            if (quantity > 0) {
                const subtotal = quantity * price;
                total += subtotal;

                // Crear fila para la tabla
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${quantity}</td>
                    <td>${name}</td>
                    <td>${subtotal.toFixed(2)} Bs</td>
                `;
                orderTableBody.appendChild(row);

                // Guardar detalles para el mensaje de WhatsApp
                orderDetails.push({
                    name: name,
                    quantity: quantity,
                    subtotal: subtotal
                });
            }
        });

        totalPriceElement.textContent = `${total.toFixed(2)} Bs`;
        updateWhatsAppLink(total, orderDetails);
    }

    function updateWhatsAppLink(total, orderDetails) {
        let message = "Hola, me gustaría hacer un pedido:\n\n";
        
        orderDetails.forEach(item => {
            message += `${item.quantity} x ${item.name} - ${item.subtotal.toFixed(2)} Bs\n`;
        });

        message += `\n*Total:* ${total.toFixed(2)} Bs\n`;
        
        // Agregar los datos del formulario al mensaje
        const name = document.getElementById('name').value;
        const address = document.getElementById('address').value;
        const notes = document.getElementById('notes').value;

        if (name) message += `\n*Nombre:* ${name}`;
        if (address) message += `\n*Dirección:* ${address}`;
        if (notes) message += `\n*Notas:* ${notes}`;

        const whatsappLink = `https://wa.me/59173882919?text=${encodeURIComponent(message)}`;
        placeOrderBtn.onclick = () => {
            if (phoneInput.value.trim() === '') {
                alert('Por favor, ingresa tu número de teléfono.');
                return; 
            }
            window.open(whatsappLink, '_blank');
        };
    }

    // Escuchar cambios en todos los campos de cantidad
    quantityInputs.forEach(input => {
        input.addEventListener('change', updateOrderSummary);
    });

    // Escuchar cambios en los campos de información de envío para actualizar el enlace de WhatsApp
    document.querySelectorAll('#name, #address, #notes, #phone').forEach(input => {
        input.addEventListener('input', () => {
            updateOrderSummary();
        });
    });

    // Llamar a la función al cargar la página para inicializar
    updateOrderSummary();
});