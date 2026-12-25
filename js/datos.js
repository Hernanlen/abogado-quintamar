/* Contenido de la página. Todo es ficticio: cambia los textos aquí. */
window.DATOS = {

  /* Letra chica de la portada. La cláusula 14 contiene la frase del zoom. */
  letraChica: [
    'UNO. Objeto. El dueño entrega en alquiler la vivienda de la calle Los Tilos con sus puertas, sus ventanas y sus goteras, que el inquilino declara conocer y aceptar aunque nadie se las haya mostrado antes de este acto.',
    'DOS. Destino. La vivienda se usará solo como vivienda. Trabajar en la mesa de la cocina podrá considerarse, a criterio del dueño, un cambio de destino, y el inquilino responderá por ello con la cuota siguiente.',
    'TRES. Depósito. El inquilino entrega dos meses de depósito, que el dueño devolverá cuando lo considere oportuno, una vez descontados los gastos que el propio dueño calcule con la fórmula que el propio dueño decida.',
    'CUATRO. Cuota. La cuota vence el primer día de cada mes. Un día de retraso cuenta como un mes de retraso, y un mes de retraso cuenta como la voluntad del inquilino de marcharse sin reclamar nada.',
    'CINCO. Lectura. El inquilino declara haber leído este contrato completo y con calma. Si estás leyendo esta línea con la lupa, ya hiciste más que la mayoría de quienes firman.',
    'SEIS. Servicios. Agua, luz, gas, basura y cualquier servicio que se invente después de la firma corren por cuenta del inquilino, junto con las deudas anteriores que pudieran aparecer a nombre de otra persona.',
    'SIETE. Reparaciones. Toda reparación de la vivienda, sea cual sea su origen, corre por cuenta del inquilino, incluidas las tuberías anteriores a su nacimiento y el techo que ya estaba así cuando llegó.',
    'OCHO. Mascotas. No se admiten animales. Las plantas de más de un metro necesitan permiso por escrito, que el dueño contestará en un plazo razonable, entendiendo por razonable el que resulte de contestar.',
    'NUEVE. Ruidos. El inquilino evitará los ruidos molestos. Se considera molesto cualquier ruido que moleste, y basta la palabra del vecino del primero para que se dé por probado sin necesidad de escucharlo.',
    'DIEZ. Mejoras. Lo que el inquilino pinte, repare, instale o mejore quedará para el dueño sin pago alguno. Lo que no mejore se descontará del depósito al que se refiere la cláusula tercera.',
    'ONCE. Visitas. El dueño podrá entrar en la vivienda en cualquier momento para revisar su estado, y el inquilino procurará estar presente, ausente o donde menos estorbe, según se le indique ese mismo día.',
    'DOCE. Penalidad. Si el inquilino se marcha antes del plazo pagará los meses que falten. Si quien termina el contrato antes de tiempo es el dueño, las partes lamentarán lo ocurrido y seguirán siendo amigas.',
    'TRECE. Anexos. Forman parte de este contrato los anexos primero a cuarto, que se entregarán después de la firma y que el inquilino acepta desde ahora, digan lo que digan y los entregue quien los entregue.'
  ],
  clausula14: ['CATORCE. Renovación. Vencido el plazo, el contrato se renovará por doce meses más', 'sin previo aviso', 'y el inquilino pagará la nueva cuota desde el primer día, sin que pueda alegar que no lo sabía, porque está escrito aquí.'],

  contratos: {
    alquiler: {
      titulo: 'Contrato de alquiler de vivienda',
      clausulas: [
        { n: 3, t: 'Depósito', antes: 'El inquilino entrega dos meses de depósito, que el dueño devolverá', quita: 'cuando lo considere oportuno', pone: 'a más tardar 30 días después de recibir las llaves', fin: '.', significa: 'Puede tardar años en devolverte el dinero sin incumplir nada.', porque: 'Pongo una fecha. Un plazo sin fecha no obliga a nadie.' },
        { n: 7, t: 'Reparaciones', antes: 'Toda reparación de la vivienda,', quita: 'sea cual sea su origen,', pone: 'salvo tuberías, techo y estructura,', fin: ' corre por cuenta del inquilino.', significa: 'Si revienta una tubería de hace cuarenta años, la pagas tú.', porque: 'Tú respondes por lo que usas. El dueño, por el edificio.' },
        { n: 11, t: 'Visitas', antes: 'El dueño podrá entrar en la vivienda', quita: 'en cualquier momento', pone: 'con 48 horas de aviso y contigo presente', fin: ' para revisar su estado.', significa: 'Le das permiso para abrir tu puerta un domingo a las siete.', porque: 'Puede revisar, pero acordando antes el día y la hora.' },
        { n: 14, t: 'Renovación', antes: 'Vencido el plazo, el contrato se renovará por doce meses más', quita: 'sin previo aviso', pone: 'si te avisan 30 días antes, por escrito', fin: '.', significa: 'Te cobran un año más y nadie tiene que avisarte.', porque: 'Con el aviso puedes negociar, mudarte o quedarte sabiendo el precio.' }
      ]
    },
    trabajo: {
      titulo: 'Contrato de trabajo',
      clausulas: [
        { n: 2, t: 'Funciones', antes: 'La trabajadora hará las tareas de diseño gráfico y', quita: 'todas las que la empresa le indique', pone: 'las propias de ese puesto', fin: '.', significa: 'Hoy diseñas. Mañana atiendes el almacén por el mismo sueldo.', porque: 'El puesto pone el límite. Si cambia, se habla y se paga.' },
        { n: 5, t: 'Horario', antes: 'La jornada es de ocho horas,', quita: 'ampliable según necesidades', pone: 'y las horas extra se pagan aparte', fin: '.', significa: 'Las horas extra existen, pero nadie dijo que te las paguen.', porque: 'Lo que se trabaja de más queda escrito y tiene precio.' },
        { n: 9, t: 'Competencia', antes: 'Al salir de la empresa, no podrá trabajar en el sector', quita: 'durante tres años', pone: 'durante seis meses, con una compensación mensual', fin: '.', significa: 'Si te vas, pasas tres años sin poder vivir de lo que sabes hacer.', porque: 'Si te piden no trabajar, que lo paguen y que dure poco.' },
        { n: 12, t: 'Salida', antes: 'Al terminar, la trabajadora firmará un finiquito', quita: 'por la cantidad que la empresa determine', pone: 'con el detalle de sueldo, vacaciones y días pendientes', fin: '.', significa: 'Firmas hoy una cifra que otra persona pondrá después.', porque: 'Con el detalle puedes sumar y comprobar.' }
      ]
    },
    socios: {
      titulo: 'Acuerdo entre socios',
      clausulas: [
        { n: 1, t: 'Aportes', antes: 'Cada socio pondrá en el negocio', quita: 'lo que buenamente pueda', pone: 'las cantidades y fechas de la lista adjunta', fin: '.', significa: 'Uno pone los ahorros. El otro pone las ganas. Y los dos son dueños a medias.', porque: 'Una lista con montos y fechas evita la discusión más larga.' },
        { n: 4, t: 'Decisiones', antes: 'Las decisiones importantes se tomarán', quita: 'de común acuerdo', pone: 'por acuerdo y, si hay empate, por la persona que nombramos aquí', fin: '.', significa: 'Son dos. El día que no estén de acuerdo, el negocio se queda quieto.', porque: 'El desempate se elige ahora, cuando todavía se llevan bien.' },
        { n: 6, t: 'Salida', antes: 'El socio que se retire recibirá su parte', quita: 'según la situación del negocio', pone: 'según una valoración externa, en 90 días como máximo', fin: '.', significa: 'Quien se queda decide cuánto vale lo tuyo y cuándo te lo paga.', porque: 'El precio lo pone alguien de fuera y el pago tiene fecha.' },
        { n: 8, t: 'Deudas', antes: 'Los socios responden por las deudas del negocio', quita: 'de forma solidaria', pone: 'cada uno hasta el valor de lo que puso', fin: '.', significa: 'Solidaria suena bien. Quiere decir que pueden cobrarte a ti la deuda entera.', porque: 'Cada uno arriesga lo que puso, y nada más.' }
      ]
    }
  },

  avisos: [
    { id: 'firmar', foto: 'Una persona frente a una hoja por firmar', t: 'Tengo que firmar mañana', a: 'Veintidós páginas. Dicen que es el formato de siempre.', hoy: 'Pide el archivo y un día más. Si se niegan a dártelo, ya te dijeron algo.', evita: 'Firmar con la promesa de que después lo corrigen.', trae: 'El documento completo, con todos sus anexos.' },
    { id: 'despido', foto: 'Una oficina vacía con paredes de vidrio', t: 'Me despidieron', a: 'Me dieron un papel y me pidieron firmarlo antes de salir.', hoy: 'Pide copia de todo lo que te entreguen y anota la fecha y quién estaba.', evita: 'Firmar un finiquito con la cantidad en blanco.', trae: 'Contrato, últimos tres recibos de sueldo y la carta de despido.' },
    { id: 'deposito', foto: 'Una llave puesta en la cerradura de una puerta', t: 'No me devuelven el depósito', a: 'Entregué las llaves hace dos meses. Ahora habla de una mancha.', hoy: 'Junta las fotos del día en que te fuiste y escríbele por mensaje, así queda registro.', evita: 'Acordar descuentos por teléfono.', trae: 'Contrato, comprobante del depósito, fotos y mensajes.' },
    { id: 'subida', foto: 'La fachada de un edificio de apartamentos', t: 'Me suben el alquiler', a: 'Avisó por WhatsApp. El contrato dice otra cosa, creo.', hoy: 'Busca en tu contrato la cláusula de renovación y hazle una foto.', evita: 'Pagar la cuota nueva antes de revisarla. Podrían tomarlo como que aceptas.', trae: 'Contrato, últimos recibos y el mensaje.' },
    { id: 'sincontrato', foto: 'Unas manos sirven leche en una taza de café', t: 'Trabajo sin contrato', a: 'Ocho meses cumpliendo horario. Cobro por transferencia.', hoy: 'Guarda en un lugar tuyo los mensajes con horarios, tareas y pagos.', evita: 'Renunciar por escrito antes de que hablemos.', trae: 'Transferencias, mensajes, correos y nombres de compañeros.' },
    { id: 'socio', foto: 'Sillas vacías junto a una mesa pequeña', t: 'Mi socio se fue', a: 'Con la clave del banco y la lista de clientes.', hoy: 'Avisa al banco y cambia los accesos que estén a tu nombre.', evita: 'Repartir dinero o mercadería sin un papel firmado.', trae: 'El acuerdo, si existe, extractos del banco y lista de deudas.' },
    { id: 'prestamo', foto: 'Unas manos sostienen billetes', t: 'Presté dinero', a: 'A un primo. Tengo los mensajes y poca paciencia.', hoy: 'Escríbele la cantidad y la fecha, y pídele que las confirme.', evita: 'Publicarlo en redes.', trae: 'Comprobante de la transferencia y la conversación completa.' },
    { id: 'negocio', foto: 'El cartel de abierto en la puerta de una tienda', t: 'Abro un negocio con mi hermana', a: 'Nunca discutimos. Todavía.', hoy: 'Escriban por separado quién pone qué y qué pasa si una se va. Después comparen.', evita: 'Alquilar el local a nombre de una sola.', trae: 'Las dos listas y una idea del presupuesto.' },
    { id: 'otra', foto: 'Tres teléfonos públicos en una pared amarilla', t: 'Me pasó otra cosa', a: 'No sale en esta página, pero me quita el sueño.', hoy: 'Escríbelo en dos líneas, con fechas. Si no es lo mío, te digo quién lo lleva.', evita: 'Firmar o pagar algo mientras tanto.', trae: 'Cualquier papel que te hayan dado.' }
  ]
};
