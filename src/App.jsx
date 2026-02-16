import { useState, useEffect, useRef } from "react";

const allQuestions = [
  {
    id: 1, article: "Art. 53",
    question: "Un grupo de vecinos quiere demandar a una constructora por daños estructurales en el edificio. Un vecino argumenta que el consorcio no puede ser parte porque no es persona natural ni jurídica. ¿Tiene razón?",
    options: [
      "Sí, el Código limita la capacidad para ser parte a personas naturales y jurídicas únicamente",
      "No, los patrimonios autónomos pueden ser parte y el consorcio encuadra en esa categoría",
      "No, la norma permite que sean parte otros sujetos que la ley determine expresamente",
      "Sí, cada propietario debe demandar individualmente como litisconsorte del proceso"
    ],
    correct: 2,
    explanation: "El Art. 53 establece que pueden ser parte: personas naturales, jurídicas, patrimonios autónomos, el concebido, y «los demás que determine la ley»."
  },
  {
    id: 2, article: "Art. 54",
    question: "Una fiduciaria administra un patrimonio autónomo demandado. El fideicomitente pretende comparecer directamente al proceso. ¿Es procedente?",
    options: [
      "Sí, el fideicomitente es titular originario de los bienes fideicomitidos",
      "No, comparece el representante legal de la fiduciaria como vocera",
      "Sí, con poder especial otorgado por la fiduciaria y protocolizado",
      "Depende de las cláusulas del contrato de fiducia mercantil celebrado"
    ],
    correct: 1,
    explanation: "El Art. 54 es expreso: los patrimonios autónomos comparecerán por medio del representante legal o apoderado de la sociedad fiduciaria, quien actuará como su vocera."
  },
  {
    id: 3, article: "Art. 54",
    question: "Una SAS tiene tres representantes, dos con facultad conjunta y uno suplente. Se cita al suplente para notificar la demanda. ¿Es válida la citación?",
    options: [
      "No, debieron citar conjuntamente a los dos representantes principales",
      "Sí, puede citarse a cualquiera aunque no pueda obrar separadamente",
      "Solo si el suplente ratifica la notificación dentro de tres días hábiles",
      "No, el suplente solo actúa ante la ausencia temporal de los principales"
    ],
    correct: 1,
    explanation: "El Art. 54 dispone que cuando la persona jurídica demandada tenga varios representantes, podrá citarse a cualquiera de ellos, aunque no esté facultado para obrar separadamente."
  },
  {
    id: 4, article: "Art. 55",
    question: "Un menor debe comparecer a un proceso donde NO interviene defensor de familia. Su madre tiene conflicto de intereses con él. ¿Quién solicita curador ad lítem?",
    options: [
      "El Ministerio Público, un pariente del menor, o el juez de oficio",
      "Solo la madre, como representante legal y titular de la patria potestad",
      "El ICBF de forma obligatoria por mandato constitucional de protección",
      "Exclusivamente el Ministerio Público por tratarse de un menor de edad"
    ],
    correct: 0,
    explanation: "El Art. 55.1 señala que el juez designará curador ad lítem a petición del Ministerio Público, de uno de los parientes, o de oficio."
  },
  {
    id: 5, article: "Art. 55",
    question: "Un hijo de familia va a demandar a su padre. La madre lo representará. ¿Se necesita autorización judicial previa?",
    options: [
      "No, cuando lo representa el otro progenitor no se necesita autorización",
      "Sí, salvo que el defensor de familia asuma directamente la representación",
      "Sí, todo litigio de un menor contra un progenitor exige autorización del juez",
      "No, pero se requiere concepto previo favorable del defensor de familia"
    ],
    correct: 0,
    explanation: "El Art. 55.2 es claro: cuando el hijo litigue contra un progenitor y lo represente el otro, no será necesaria la autorización del juez."
  },
  {
    id: 6, article: "Art. 56",
    question: "El curador ad lítem del demandado concilia con el demandante y dispone del derecho en litigio. ¿Es válido ese acto?",
    options: [
      "Sí, el curador ostenta todas las facultades procesales sin limitación alguna",
      "Sí, siempre que el juez homologue la conciliación y la halle conforme a derecho",
      "Sí, si la conciliación resulta objetivamente favorable a los intereses del representado",
      "No, el curador puede actuar procesalmente pero no puede disponer del derecho"
    ],
    correct: 3,
    explanation: "El Art. 56 faculta al curador para todos los actos procesales no reservados a la parte, pero le prohíbe recibir y disponer del derecho en litigio."
  },
  {
    id: 7, article: "Art. 57",
    question: "Pedro actúa como agente oficioso del demandante. Se notifica el auto admisorio al representado. ¿Cuáles son los plazos?",
    options: [
      "5 días para caución y 20 días para que el representado ratifique la demanda",
      "30 días para caución y 10 para ratificación, siendo la caución el plazo mayor",
      "10 días para la caución y 30 días para la ratificación por el representado",
      "15 días para cada carga, pues la ley fija plazos iguales para caución y ratificación"
    ],
    correct: 2,
    explanation: "El Art. 57 señala: caución dentro de los 10 días siguientes a la notificación, y ratificación dentro de los 30 días."
  },
  {
    id: 8, article: "Art. 57",
    question: "Un agente oficioso presenta demanda a nombre de María (en el exterior). Ella no ratifica en 30 días. ¿Qué pasa?",
    options: [
      "Se termina el proceso y se condena al agente a costas y perjuicios al demandado",
      "Se suspende indefinidamente hasta que María regrese y ratifique personalmente",
      "El juez concede un plazo adicional de 30 días por hallarse María en el exterior",
      "El proceso continúa y se nombra curador ad lítem para representar a María"
    ],
    correct: 0,
    explanation: "El Art. 57 dispone que si la parte no ratifica en 30 días, se declarará terminado el proceso y se condenará al agente oficioso."
  },
  {
    id: 9, article: "Art. 57",
    question: "El agente oficioso del demandado no logra la ratificación ni presta caución. ¿Cuál es la consecuencia?",
    options: [
      "Se termina el proceso, igual que con la agencia oficiosa del demandante ausente",
      "Se nombra curador ad lítem al demandado para que lo represente en adelante",
      "La demanda se tendrá por no contestada y se reanudará la actuación procesal",
      "Se condena solidariamente al agente y al demandado a pagar los perjuicios"
    ],
    correct: 2,
    explanation: "A diferencia de la agencia del demandante, la consecuencia es que la demanda se tendrá por no contestada y se reanuda la actuación."
  },
  {
    id: 10, article: "Art. 58",
    question: "Una ONG extranjera sin ánimo de lucro quiere operar en Colombia. ¿Qué debe hacer para su representación judicial?",
    options: [
      "Registrarse en la Cámara de Comercio del domicilio donde operará en Colombia",
      "Protocolizar en notaría existencia, representación y poder, e inscribir extracto",
      "Nombrar un agente oficioso en Colombia mientras constituye domicilio permanente",
      "Apostillar documentos y acreditarlos ante el Ministerio de Relaciones Exteriores"
    ],
    correct: 1,
    explanation: "El Art. 58 exige protocolizar en notaría la prueba de existencia y representación, el poder, e inscribir extracto en la oficina pública."
  },
  {
    id: 11, article: "Art. 59",
    question: "Una sociedad colombiana tiene sucursal en Medellín sin representante designado. ¿Quién la representa judicialmente?",
    options: [
      "Debe comparecer necesariamente el representante legal principal desde la sede",
      "Un curador ad lítem que el juez designará ante la ausencia de representante",
      "La persona que lleve la dirección de la sucursal asume esa representación",
      "El revisor fiscal de la sociedad, con representación residual por disposición legal"
    ],
    correct: 2,
    explanation: "El Art. 59 dispone que cuando carezca de representante en la sucursal, será representada por quien lleve la dirección de esta."
  },
  {
    id: 12, article: "Art. 60",
    question: "Tres demandantes son litisconsortes facultativos. Uno interpone apelación favorable. ¿Beneficia a los otros dos?",
    options: [
      "Sí, la apelación se extiende a todos por el principio de economía procesal",
      "No, son litigantes separados; los actos de uno no redundan en provecho de otros",
      "Sí, por la solidaridad procesal entre quienes litigan del mismo lado",
      "Solo si los otros se adhieren al recurso dentro del término de ejecutoria"
    ],
    correct: 1,
    explanation: "El Art. 60 establece que los litisconsortes facultativos son litigantes separados; los actos de cada uno no redundan en provecho ni en perjuicio de los otros."
  },
  {
    id: 13, article: "Art. 61",
    question: "En un litisconsorcio necesario de 4 personas, 3 quieren conciliar y disponer del derecho. ¿Pueden?",
    options: [
      "Sí, basta la mayoría absoluta de litisconsortes para disponer válidamente",
      "No, los actos de disposición solo tienen eficacia si emanan de todos ellos",
      "Sí, con autorización judicial y si el cuarto no se opone en cinco días",
      "Sí, el cuarto queda vinculado por la conciliación como cosa juzgada"
    ],
    correct: 1,
    explanation: "El Art. 61 establece que los actos que impliquen disposición del derecho en litigio solo tendrán eficacia si emanan de todos."
  },
  {
    id: 14, article: "Art. 61",
    question: "Dictada sentencia de primera instancia, se descubre que faltó integrar un litisconsorte necesario. ¿Puede el juez citarlo?",
    options: [
      "No, la citación debió ordenarse antes de la sentencia de primera instancia",
      "Sí, puede hacerlo en cualquier etapa para sanear el vicio del debido proceso",
      "Sí, pero solo a petición de parte mediante incidente de nulidad en 5 días",
      "No, debe anularse todo desde el auto admisorio y reiniciar la actuación"
    ],
    correct: 0,
    explanation: "El Art. 61 dispone que el juez ordenará la citación «mientras no se haya dictado sentencia de primera instancia»."
  },
  {
    id: 15, article: "Art. 62",
    question: "Un cuasinecesario interviene después de decretadas las pruebas de las partes. ¿Puede pedir pruebas?",
    options: [
      "Sí, tiene facultades plenas de parte sin restricción temporal alguna",
      "Sí, pero únicamente pruebas documentales que no requieran práctica oral",
      "Sí, dentro de los cinco días siguientes a aceptarse su intervención",
      "No, solo podía pedirlas si intervenía antes del decreto de pruebas"
    ],
    correct: 3,
    explanation: "El Art. 62 establece que podrán solicitar pruebas si intervienen antes de ser decretadas las de las partes; si concurren después, toman el proceso en el estado en que se encuentre."
  },
  {
    id: 16, article: "Art. 63",
    question: "Un tercero quiere intervenir como excluyente. Ya pasó la audiencia inicial y se está en instrucción. ¿Procede?",
    options: [
      "Sí, puede hacerlo en cualquier momento antes de la sentencia de primera instancia",
      "Sí, pero su pretensión debe tramitarse en proceso separado que se acumulará",
      "Sí, pero requiere aceptación de ambas partes y autorización expresa del juez",
      "No, la intervención excluyente solo puede formularse hasta la audiencia inicial"
    ],
    correct: 3,
    explanation: "El Art. 63 limita la intervención excluyente: podrá formularse «hasta la audiencia inicial»."
  },
  {
    id: 17, article: "Art. 64",
    question: "El demandado quiere llamar en garantía a su aseguradora. Ya contestó la demanda hace dos semanas. ¿Puede?",
    options: [
      "No, debe hacerse en la demanda o dentro del término para contestarla",
      "Sí, puede formularse hasta la celebración de la audiencia inicial del proceso",
      "Sí, puede hacerse en cualquier momento anterior a la sentencia de primera instancia",
      "Sí, si presta caución para garantizar los perjuicios por la demora que cause"
    ],
    correct: 0,
    explanation: "El Art. 64 es preciso: el llamamiento en garantía podrá pedirse en la demanda o dentro del término para contestarla."
  },
  {
    id: 18, article: "Art. 66",
    question: "Se admite un llamamiento en garantía pero no logran notificar al convocado. ¿Cuánto plazo hay?",
    options: [
      "3 meses desde el auto que admitió el llamamiento en garantía del proceso",
      "1 año, por analogía con el término general de caducidad para notificaciones",
      "6 meses; si no se notifica en ese plazo, el llamamiento se torna ineficaz",
      "No hay límite temporal; se puede intentar la notificación indefinidamente"
    ],
    correct: 2,
    explanation: "El Art. 66 dispone que si la notificación no se logra dentro de los 6 meses siguientes, el llamamiento será ineficaz."
  },
  {
    id: 19, article: "Art. 66",
    question: "Se llama en garantía a alguien que ya actúa como parte en el proceso. ¿Debe notificársele personalmente?",
    options: [
      "Sí, toda notificación de llamamiento debe ser personal sin ninguna excepción",
      "Sí, pero puede suplirse por estado si la personal no se logra en cinco días",
      "No, si ya actúa como parte o representante no requiere notificación personal",
      "Depende de si actúa como demandante o como demandado en el mismo proceso"
    ],
    correct: 2,
    explanation: "El parágrafo del Art. 66 establece que no será necesario notificar personalmente cuando el llamado ya actúe como parte o representante."
  },
  {
    id: 20, article: "Art. 67",
    question: "Juan es demandado como poseedor, pero es solo tenedor. No dice nada en el traslado. ¿Qué le ocurre?",
    options: [
      "Será condenado a pagar perjuicios y multa de 15 a 30 SMLMV por su silencio",
      "El juez investiga de oficio al poseedor y lo vincula sin consecuencia para Juan",
      "Nada, el proceso se archiva por falta de legitimación en la causa por pasiva",
      "Se le nombra curador ad lítem para decidir si denuncia al verdadero poseedor"
    ],
    correct: 0,
    explanation: "El Art. 67 impone consecuencia severa: condena a pagar perjuicios y multa de 15 a 30 SMLMV por no expresar que tiene la cosa a nombre de otro."
  },
  {
    id: 21, article: "Art. 67",
    question: "El demandado designa al poseedor, pero este no comparece al proceso. ¿Qué pasa?",
    options: [
      "Se archiva el proceso por imposibilidad de integrar el contradictorio",
      "Se nombra curador ad lítem al poseedor y el demandado original sale del proceso",
      "Se condena en rebeldía al poseedor y se libera al demandado de toda obligación",
      "El proceso sigue con el demandado y la sentencia surte efectos sobre ambos"
    ],
    correct: 3,
    explanation: "El Art. 67 establece que si el citado no comparece, el proceso continuará con el demandado, y la sentencia surtirá efectos respecto de ambos."
  },
  {
    id: 22, article: "Art. 68",
    question: "Una sociedad parte en el proceso se fusiona. Los sucesores no comparecen. ¿La sentencia los afecta?",
    options: [
      "No, sin comparecencia no hay vinculación procesal ni efectos de cosa juzgada",
      "Sí, la sentencia produce efectos respecto de ellos aunque no hayan concurrido",
      "Solo si el juez los cita de oficio y les corre traslado dentro de treinta días",
      "No, debe reiniciarse el proceso contra la sociedad resultante de la fusión"
    ],
    correct: 1,
    explanation: "El Art. 68: la sentencia producirá efectos respecto de los sucesores «aunque no concurran»."
  },
  {
    id: 23, article: "Art. 68",
    question: "El demandante cede su derecho litigioso a un tercero que quiere sustituirlo. ¿Qué se requiere?",
    options: [
      "Autorización del juez mediante auto motivado evaluando la conveniencia",
      "Nada: la cesión del derecho litigioso opera la sustitución automáticamente",
      "La aceptación expresa de la parte contraria para que proceda la sustitución",
      "Aprobación conjunta del juez y del demandado, más caución del cesionario"
    ],
    correct: 2,
    explanation: "El Art. 68 permite intervenir como litisconsorte, pero para sustituir al cedente se requiere que la parte contraria lo acepte expresamente."
  },
  {
    id: 24, article: "Art. 70",
    question: "Un tercero interviene tras la audiencia de pruebas y pide repetir todas las pruebas. ¿Tiene derecho?",
    options: [
      "No, toma el proceso en el estado en que se halle al momento de su intervención",
      "Sí, el debido proceso exige que pueda controvertir todas las pruebas practicadas",
      "Sí, pero solo puede pedir repetición de las pruebas que directamente le perjudiquen",
      "Depende del tipo de intervención y de la discrecionalidad razonada del juez"
    ],
    correct: 0,
    explanation: "El Art. 70 consagra la irreversibilidad: los intervinientes y sucesores toman el proceso en el estado en que se halle."
  },
  {
    id: 25, article: "Art. 71",
    question: "Un coadyuvante del demandado presenta solicitud de allanamiento a las pretensiones. ¿Es procedente?",
    options: [
      "Sí, el coadyuvante tiene exactamente las mismas facultades que la parte que ayuda",
      "No, el coadyuvante está limitado exclusivamente a actuar en la etapa probatoria",
      "Sí, si cuenta con autorización expresa del demandado para realizar ese acto",
      "No, no puede realizar actos en oposición con la parte ni disponer del derecho"
    ],
    correct: 3,
    explanation: "El Art. 71 limita al coadyuvante: puede efectuar actos procesales en cuanto no estén en oposición con los de la parte y no impliquen disposición del derecho."
  },
  {
    id: 26, article: "Art. 71",
    question: "Un acreedor del demandado quiere coadyuvarlo en un proceso ejecutivo. ¿Es procedente?",
    options: [
      "Sí, procede en cualquier proceso siempre que se acredite interés legítimo",
      "Sí, el acreedor tiene interés patrimonial directo que podría verse afectado",
      "No, la coadyuvancia solo es procedente en los procesos declarativos",
      "No, debería usar el llamamiento en garantía para proteger su crédito"
    ],
    correct: 2,
    explanation: "El Art. 71 es taxativo: «La coadyuvancia solo es procedente en los procesos declarativos.»"
  },
  {
    id: 27, article: "Art. 72",
    question: "El juez advierte colusión entre las partes que perjudicaría a un tercero. ¿Puede actuar sin que nadie lo pida?",
    options: [
      "No, debe esperar a que el tercero intervenga para hacer valer sus derechos",
      "No, solo puede actuar a petición formal del Ministerio Público en el proceso",
      "Sí, puede ordenar de oficio la citación de quienes puedan ser perjudicados",
      "Sí, pero exclusivamente en segunda instancia cuando haya mayor certeza"
    ],
    correct: 2,
    explanation: "El Art. 72 faculta al juez para que, en cualquiera de las instancias, ordene de oficio la citación de quienes puedan resultar perjudicados."
  },
  {
    id: 28, article: "Art. 73",
    question: "Un comerciante quiere presentar demanda sin abogado, invocando el acceso a la justicia. ¿Puede?",
    options: [
      "Sí, el acceso a la justicia prevalece sobre cualquier requisito legal procesal",
      "La regla general exige abogado, salvo que la ley permita intervención directa",
      "No, siempre se debe comparecer por conducto de abogado sin excepción",
      "Sí, en todos los procesos de menor cuantía se permite comparecer sin abogado"
    ],
    correct: 1,
    explanation: "El Art. 73 establece la regla general de postulación por abogado, «excepto en los casos en que la ley permita su intervención directa»."
  },
  {
    id: 29, article: "Art. 74",
    question: "Un abogado recibe poder especial por mensaje de datos pero SIN firma digital. ¿Es válido?",
    options: [
      "Sí, los mensajes de datos siempre tienen validez jurídica sin más requisitos",
      "No, el CGP exige firma digital para el poder especial otorgado por ese medio",
      "Sí, si se autentica ante notario dentro de los diez días siguientes al envío",
      "Sí, basta con que el juez lo acepte al presentarse la demanda en el proceso"
    ],
    correct: 1,
    explanation: "El Art. 74 establece que «se podrá conferir poder especial por mensaje de datos con firma digital». Sin firma digital no es válido."
  },
  {
    id: 30, article: "Art. 74",
    question: "Un cliente otorga poder general para toda clase de procesos mediante documento privado. ¿Es procedente?",
    options: [
      "Sí, puede otorgarse por cualquier medio que acredite la voluntad del poderdante",
      "Sí, si se inscribe en el registro nacional de abogados dentro de diez días",
      "Sí, si se autentica ante notario y se presenta personalmente ante el juez",
      "No, los poderes generales solo pueden conferirse por escritura pública"
    ],
    correct: 3,
    explanation: "El Art. 74 es claro: los poderes generales para toda clase de procesos solo podrán conferirse por escritura pública."
  },
  {
    id: 31, article: "Art. 75",
    question: "Se acumulan dos procesos donde una misma parte tiene apoderados diferentes. ¿Cuál continúa?",
    options: [
      "El que tenga poder con facultades más amplias para representar al poderdante",
      "Ambos continúan simultáneamente con facultades compartidas en el acumulado",
      "El que designe el juez según criterio de idoneidad y experiencia profesional",
      "El del proceso más antiguo, salvo que el poderdante disponga otra cosa"
    ],
    correct: 3,
    explanation: "El Art. 75: continuará el que ejercía el poder en el proceso más antiguo, mientras el poderdante no disponga otra cosa."
  },
  {
    id: 32, article: "Art. 75",
    question: "Una empresa da poder a una firma de abogados y simultáneamente otro abogado externo actúa en el mismo proceso. ¿Válido?",
    options: [
      "Sí, si uno tiene poder general y otro especial pueden coexistir válidamente",
      "Sí, si ambos coordinan actuaciones y no presentan escritos contradictorios",
      "Sí, si la firma autoriza expresamente la actuación paralela del otro abogado",
      "No, nunca puede actuar simultáneamente más de un apoderado de una persona"
    ],
    correct: 3,
    explanation: "El Art. 75 prohíbe expresamente que actúe simultáneamente más de un apoderado judicial de una misma persona."
  },
  {
    id: 33, article: "Art. 76",
    question: "Un abogado renuncia al poder. ¿Desde cuándo deja de surtir efectos la representación?",
    options: [
      "Desde que presenta el memorial de renuncia ante la secretaría del juzgado",
      "Desde que el juez profiere auto aceptando formalmente la renuncia al poder",
      "5 días después de presentar el memorial con comunicación al poderdante",
      "Desde que el poderdante acusa recibo y procede a designar nuevo apoderado"
    ],
    correct: 2,
    explanation: "El Art. 76 dispone que la renuncia no pone término al poder sino 5 días después de presentado el memorial, acompañado de la comunicación al poderdante."
  },
  {
    id: 34, article: "Art. 76",
    question: "Fallece el demandante después de presentada la demanda. ¿Termina el poder del apoderado?",
    options: [
      "Sí, la muerte extingue todo mandato según las reglas generales del Código Civil",
      "No, el poder judicial es irrevocable sin importar las vicisitudes del mandante",
      "Sí, salvo que los herederos ratifiquen el poder dentro de los 30 días siguientes",
      "No, el mandato subsiste pero los herederos o sucesores pueden revocarlo"
    ],
    correct: 3,
    explanation: "El Art. 76 establece que la muerte del mandante no pone fin al mandato judicial si ya se presentó la demanda, pero puede ser revocado por herederos."
  },
  {
    id: 35, article: "Art. 77",
    question: "En el poder se prohíbe al abogado recibir notificaciones del auto admisorio. ¿Es eficaz la cláusula?",
    options: [
      "Sí, el poderdante tiene libertad contractual para limitar las facultades",
      "No, cualquier restricción sobre esa facultad se tendrá por no escrita",
      "Sí, pero debe ser ratificada ante el juez para surtir efectos procesales",
      "Depende de si es poder general o especial, pues las reglas son distintas"
    ],
    correct: 1,
    explanation: "El Art. 77 establece que el poder habilita para recibir notificación del auto admisorio, prestar juramento estimatorio y confesar, y cualquier restricción se tendrá por no escrita."
  },
  {
    id: 36, article: "Art. 77",
    question: "El apoderado, sin autorización expresa, se allana y desiste de la demanda. ¿Puede hacerlo?",
    options: [
      "Sí, el poder para litigar incluye implícitamente todas las facultades de defensa",
      "Sí, pero el poderdante debe ratificarlo dentro de los diez días siguientes",
      "Sí, si el juez lo permite mediante auto motivado verificando la conveniencia",
      "No, necesita autorización expresa del poderdante para disponer del derecho"
    ],
    correct: 3,
    explanation: "El Art. 77 prohíbe al apoderado allanarse o disponer del derecho en litigio, salvo autorización expresa del poderdante."
  },
  {
    id: 37, article: "Art. 78",
    question: "Un abogado cambia de dirección para notificaciones pero no lo comunica. Se notifica en la anterior. ¿Es válido?",
    options: [
      "No, el juzgado debe verificar la dirección actualizada antes de toda notificación",
      "Depende de si la notificación fue efectivamente recibida por alguien en el lugar",
      "No, las notificaciones a direcciones desactualizadas son nulas de pleno derecho",
      "Sí, quien no comunica el cambio asume que se notifique en la dirección anterior"
    ],
    correct: 3,
    explanation: "El Art. 78.5 impone el deber de comunicar por escrito cualquier cambio, so pena de que las notificaciones se surtan válidamente en el anterior."
  },
  {
    id: 38, article: "Art. 78",
    question: "Un abogado subraya un párrafo del expediente físico para resaltar un punto. ¿Qué sanción recibe?",
    options: [
      "Multa de 1 SMLMV por hacer subrayados o anotaciones en el expediente",
      "Amonestación verbal del juez con constancia en el acta de la audiencia",
      "Ninguna, es una práctica común y aceptada en la cotidianidad de los juzgados",
      "Arresto de hasta cinco días por desacato a las normas de disciplina procesal"
    ],
    correct: 0,
    explanation: "El Art. 78.9 prohíbe anotaciones marginales, interlineadas, subrayados o dibujos en el expediente, so pena de multa de 1 SMLMV."
  },
  {
    id: 39, article: "Art. 79",
    question: "Un abogado altera deliberadamente la fecha y sentido de una sentencia citada. ¿Cuál causal de temeridad aplica?",
    options: [
      "Carencia manifiesta de fundamento legal de la demanda o recurso (numeral 1)",
      "Utilización del proceso para fines ilegales o con propósitos dolosos (numeral 3)",
      "Transcripciones o citas deliberadamente inexactas (numeral 6)",
      "Obstrucción por acción u omisión de la práctica de pruebas (numeral 4)"
    ],
    correct: 2,
    explanation: "El Art. 79.6 presume temeridad cuando «se hagan transcripciones o citas deliberadamente inexactas»."
  },
  {
    id: 40, article: "Art. 80",
    question: "El juez prueba la temeridad de una parte pero no puede fijar el monto del perjuicio en la sentencia. ¿Qué hace?",
    options: [
      "Se abstiene de condenar hasta que la parte afectada inicie un proceso aparte",
      "Condena en abstracto y remite a un proceso ejecutivo para determinar la suma",
      "Fija el monto según su prudente juicio sin necesidad de prueba adicional",
      "Ordenará que se liquide el monto por incidente dentro del mismo proceso"
    ],
    correct: 3,
    explanation: "El Art. 80 dispone que si no le es posible fijar el monto, ordenará que se liquide por incidente."
  },
  {
    id: 41, article: "Art. 80",
    question: "Varios demandantes actuaron con temeridad. ¿Cómo se distribuye la condena por perjuicios entre ellos?",
    options: [
      "En proporción al interés de cada uno en el proceso o incidente respectivo",
      "Solo se condena al que inició o lideró la conducta temeraria en el proceso",
      "Solidariamente entre todos por partes iguales conforme a las reglas generales",
      "Al que el juez considere más culpable según la valoración probatoria del caso"
    ],
    correct: 0,
    explanation: "El Art. 80 señala que siendo varios los responsables, se les condenará en proporción a su interés en el proceso."
  },
  {
    id: 42, article: "Art. 81",
    question: "Un apoderado actúa con temeridad. ¿Cuál es la multa y cuándo es solidaria la condena?",
    options: [
      "Multa de 1 a 10 SMLMV; siempre solidaria con el poderdante por mandato legal",
      "Multa de 5 a 20 SMLMV; nunca solidaria pues cada uno responde individualmente",
      "Multa de 10 a 50 SMLMV; solidaria si el poderdante también fue temerario",
      "Multa de 10 a 50 SMLMV; solidaria automáticamente por la relación de mandato"
    ],
    correct: 2,
    explanation: "El Art. 81 impone multa de 10 a 50 SMLMV. La condena será solidaria si el poderdante también obró con temeridad o mala fe."
  },
  {
    id: 43, article: "Art. 53",
    question: "Se quieren reconocer derechos sucesorales a favor de un nasciturus. ¿Puede el concebido ser parte en el proceso?",
    options: [
      "Sí, el concebido puede ser parte para la defensa de sus derechos expresamente",
      "No, solo las personas nacidas vivas tienen capacidad para ser parte procesal",
      "Solo si nace vivo dentro de los 300 días siguientes a la apertura de la sucesión",
      "No, únicamente puede actuar a través del defensor de familia por mandato legal"
    ],
    correct: 0,
    explanation: "El Art. 53.3 expresamente incluye al concebido como parte en un proceso, «para la defensa de sus derechos»."
  },
  {
    id: 44, article: "Art. 65",
    question: "El demandado llama en garantía a su proveedor, y este quiere llamar en garantía al fabricante. ¿Es posible?",
    options: [
      "Sí, el convocado puede a su vez llamar en garantía según la norma expresa",
      "Solo con autorización expresa y motivada del juez evaluando la procedencia",
      "No, la ley solo permite un nivel de llamamiento para evitar dilaciones indebidas",
      "No, el fabricante debe ser demandado en proceso separado e independiente"
    ],
    correct: 0,
    explanation: "El Art. 65 expresamente prevé que «el convocado podrá a su vez llamar en garantía»."
  },
  {
    id: 45, article: "Art. 69",
    question: "Un tercero intervino solo en un incidente de honorarios. ¿Puede luego actuar en el proceso principal como parte?",
    options: [
      "Sí, una vez admitido como interviniente adquiere calidad de parte en todo el proceso",
      "No, quien interviene solo en un incidente es parte únicamente en ese trámite",
      "Sí, pero necesita autorización del juez para extender su participación al principal",
      "Depende del tipo de incidente y del interés jurídico que tenga en el principal"
    ],
    correct: 1,
    explanation: "El Art. 69: cuando la intervención se concrete a un incidente o trámite, el interviniente solo será parte en ellos."
  },
  {
    id: 46, article: "Art. 76",
    question: "Le revocan el poder a un abogado. ¿Cuánto tiempo tiene para pedir regulación de honorarios por incidente?",
    options: [
      "10 días hábiles desde la ejecutoria del auto que admite la revocación",
      "30 días siguientes a la notificación de la providencia de la revocación",
      "60 días hábiles desde que se radica el nuevo poder que lo sustituye",
      "No tiene término; puede pedirlo en cualquier momento durante el proceso"
    ],
    correct: 1,
    explanation: "El Art. 76 otorga 30 días siguientes a la notificación de la providencia que admite la revocación. Después, deberá acudirse al juez laboral."
  },
  {
    id: 47, article: "Art. 78",
    question: "Un abogado presenta memorial pero no envía copia a la contraparte al día siguiente. Esta pide nulidad. ¿Procede?",
    options: [
      "Sí, el envío de copia es requisito de validez cuya omisión genera nulidad",
      "No, la omisión no afecta validez, pero puede dar lugar a multa de 1 SMLMV",
      "Sí, siempre que la contraparte demuestre un perjuicio concreto derivado",
      "No, y tampoco hay consecuencia alguna porque es un deber meramente enunciativo"
    ],
    correct: 1,
    explanation: "El Art. 78.14 establece que el incumplimiento no afecta la validez de la actuación, pero puede dar lugar a multa de hasta 1 SMLMV."
  },
  {
    id: 48, article: "Art. 57",
    question: "Pedro es agente oficioso del demandante. El representado ratifica antes de que venza el plazo de la caución. ¿Qué ocurre?",
    options: [
      "El agente oficioso queda eximido de prestar la caución por la ratificación",
      "Debe prestarse igualmente la caución como garantía de la actuación procesal",
      "Se reduce a la mitad del monto originalmente fijado por el juez del proceso",
      "El juez decide discrecionalmente si la exige según las circunstancias del caso"
    ],
    correct: 0,
    explanation: "El Art. 57 prevé que si la ratificación se produce antes de vencer el término para la caución, el agente oficioso queda eximido."
  },
  {
    id: 49, article: "Art. 63",
    question: "Hay intervención excluyente. ¿Sobre cuál pretensión debe pronunciarse primero el juez en la sentencia?",
    options: [
      "Sobre la del interviniente excluyente, pues la ley ordena resolverla primero",
      "Ambas se resuelven simultáneamente sin orden de prelación entre las partes",
      "Depende de la complejidad probatoria de cada pretensión y criterio del juez",
      "Sobre la del demandante original, por ser el primero en el tiempo del proceso"
    ],
    correct: 0,
    explanation: "El Art. 63 dispone que «en la sentencia se resolverá en primer término sobre la pretensión del interviniente»."
  },
  {
    id: 50, article: "Art. 54",
    question: "Una sociedad en liquidación es demandada. Su antiguo gerente se presenta como representante. ¿Procede?",
    options: [
      "Sí, el gerente conserva funciones hasta la cancelación del registro mercantil",
      "Sí, mientras la asamblea no haya nombrado liquidador, el gerente sigue siendo",
      "Depende de lo que establezcan los estatutos sobre representación en liquidación",
      "No, en estado de liquidación la representación corresponde al liquidador"
    ],
    correct: 3,
    explanation: "El Art. 54 es expreso: cuando la persona jurídica se encuentre en estado de liquidación, deberá ser representada por su liquidador."
  }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizCGP() {
  const [phase, setPhase] = useState("intro");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timer, setTimer] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerActive && timer > 0) {
      timerRef.current = setTimeout(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0 && timerActive) {
      handleConfirm(true);
    }
    return () => clearTimeout(timerRef.current);
  }, [timer, timerActive]);

  const startQuiz = () => {
    const shuffled = shuffle(allQuestions).slice(0, 25);
    setQuestions(shuffled);
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers([]);
    setShowExplanation(false);
    setTimer(60);
    setTimerActive(true);
    setStreak(0);
    setMaxStreak(0);
    setPhase("quiz");
  };

  const startFullQuiz = () => {
    const shuffled = shuffle(allQuestions);
    setQuestions(shuffled);
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers([]);
    setShowExplanation(false);
    setTimer(60);
    setTimerActive(true);
    setStreak(0);
    setMaxStreak(0);
    setPhase("quiz");
  };

  const handleConfirm = (timeout = false) => {
    if (confirmed) return;
    setConfirmed(true);
    setTimerActive(false);
    const isCorrect = !timeout && selected === questions[current].correct;
    const newStreak = isCorrect ? streak + 1 : 0;
    setStreak(newStreak);
    if (newStreak > maxStreak) setMaxStreak(newStreak);
    setAnswers(prev => [...prev, {
      questionId: questions[current].id,
      selected: timeout ? -1 : selected,
      correct: questions[current].correct,
      isCorrect,
      timeout
    }]);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (current + 1 >= questions.length) {
      setPhase("results");
      return;
    }
    setCurrent(c => c + 1);
    setSelected(null);
    setConfirmed(false);
    setShowExplanation(false);
    setTimer(60);
    setTimerActive(true);
  };

  const score = answers.filter(a => a.isCorrect).length;
  const total = questions.length;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  const getGrade = () => {
    if (pct >= 90) return { label: "SOBRESALIENTE", color: "#10b981", emoji: "⚖️", msg: "Dominas estos artículos como un magistrado." };
    if (pct >= 75) return { label: "NOTABLE", color: "#3b82f6", emoji: "📚", msg: "Buen manejo procesal, pero hay detalles por pulir." };
    if (pct >= 60) return { label: "APROBADO", color: "#f59e0b", emoji: "⚠️", msg: "Conoces lo básico pero las sutilezas te escapan." };
    return { label: "INSUFICIENTE", color: "#ef4444", emoji: "🔴", msg: "Necesitas repasar estos artículos con detenimiento." };
  };

  const q = questions[current];
  const grade = getGrade();

  const getArticleStats = () => {
    const stats = {};
    answers.forEach((a, i) => {
      const q = questions[i];
      if (!stats[q.article]) stats[q.article] = { correct: 0, total: 0, questions: [] };
      stats[q.article].total++;
      if (a.isCorrect) stats[q.article].correct++;
      stats[q.article].questions.push({ ...q, answer: a });
    });
    return stats;
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(145deg, #0a0e1a 0%, #121830 40%, #1a1040 100%)",
      fontFamily: "'Cormorant Garamond', 'Georgia', serif",
      color: "#e8e0d4",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,215,0,0.008) 2px, rgba(255,215,0,0.008) 4px)",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 780, margin: "0 auto", padding: "20px 16px" }}>
        
        {phase === "intro" && (
          <div style={{ textAlign: "center", paddingTop: 40 }}>
            <div style={{
              fontSize: 13, letterSpacing: 6, textTransform: "uppercase",
              color: "#c9a84c", marginBottom: 16, fontFamily: "'Helvetica Neue', sans-serif"
            }}>
              Código General del Proceso
            </div>
            <h1 style={{
              fontSize: 42, fontWeight: 700, lineHeight: 1.15,
              background: "linear-gradient(135deg, #f0d078, #c9a84c, #f0d078)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              marginBottom: 8
            }}>
              Examen Práctico
            </h1>
            <div style={{
              fontSize: 20, color: "#a09880", marginBottom: 40, fontStyle: "italic"
            }}>
              Artículos 53 al 81 — Partes, Litisconsortes,<br/>Terceros, Apoderados y Responsabilidad
            </div>

            <div style={{
              background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 12, padding: "28px 32px", textAlign: "left",
              marginBottom: 36, maxWidth: 540, margin: "0 auto 36px"
            }}>
              <div style={{ fontSize: 15, color: "#c9a84c", fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 600, marginBottom: 14, letterSpacing: 1, textTransform: "uppercase" }}>
                Instrucciones
              </div>
              <div style={{ fontSize: 17, lineHeight: 1.7, color: "#b8b0a0" }}>
                Cada pregunta plantea un caso práctico. Tienes <strong style={{ color: "#e8e0d4" }}>60 segundos</strong> por pregunta. Las respuestas requieren conocimiento preciso de la norma — no basta con intuición.
              </div>
              <div style={{ marginTop: 16, fontSize: 15, color: "#8a8070", lineHeight: 1.6 }}>
                50 preguntas cubren todos los artículos del 53 al 81. Puedes hacer el examen completo o una selección de 25 preguntas al azar.
              </div>
            </div>

            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={startFullQuiz} style={{
                background: "linear-gradient(135deg, #c9a84c, #a08530)",
                color: "#0a0e1a", border: "none", borderRadius: 8,
                padding: "16px 36px", fontSize: 17, fontWeight: 700,
                cursor: "pointer", fontFamily: "'Helvetica Neue', sans-serif",
                letterSpacing: 1, transition: "transform 0.2s"
              }}
              onMouseOver={e => e.target.style.transform = "scale(1.03)"}
              onMouseOut={e => e.target.style.transform = "scale(1)"}
              >
                50 PREGUNTAS — EXAMEN COMPLETO
              </button>
              <button onClick={startQuiz} style={{
                background: "transparent",
                color: "#c9a84c", border: "1px solid rgba(201,168,76,0.4)",
                borderRadius: 8, padding: "16px 36px", fontSize: 17, fontWeight: 600,
                cursor: "pointer", fontFamily: "'Helvetica Neue', sans-serif",
                letterSpacing: 1, transition: "all 0.2s"
              }}
              onMouseOver={e => { e.target.style.background = "rgba(201,168,76,0.08)"; e.target.style.transform = "scale(1.03)"; }}
              onMouseOut={e => { e.target.style.background = "transparent"; e.target.style.transform = "scale(1)"; }}
              >
                25 PREGUNTAS — MODO RÁPIDO
              </button>
            </div>
          </div>
        )}

        {phase === "quiz" && q && (
          <div>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: 24, flexWrap: "wrap", gap: 12
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{
                  fontFamily: "'Helvetica Neue', sans-serif", fontSize: 12,
                  letterSpacing: 3, textTransform: "uppercase", color: "#c9a84c"
                }}>
                  {current + 1} / {total}
                </span>
                <span style={{
                  background: "rgba(201,168,76,0.12)", borderRadius: 6,
                  padding: "4px 10px", fontSize: 13, color: "#c9a84c",
                  fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 600
                }}>
                  {q.article}
                </span>
                {streak > 1 && (
                  <span style={{
                    background: "rgba(16,185,129,0.15)", borderRadius: 6,
                    padding: "4px 10px", fontSize: 13, color: "#10b981",
                    fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 600
                  }}>
                    🔥 {streak} seguidas
                  </span>
                )}
              </div>
              <div style={{
                fontFamily: "'Courier New', monospace", fontSize: 22, fontWeight: 700,
                color: timer <= 10 ? "#ef4444" : timer <= 20 ? "#f59e0b" : "#4ade80",
                minWidth: 48, textAlign: "right"
              }}>
                {timer}s
              </div>
            </div>

            <div style={{
              height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 2, marginBottom: 28, overflow: "hidden"
            }}>
              <div style={{
                height: "100%", borderRadius: 2, transition: "width 1s linear, background 0.5s",
                width: `${(timer / 60) * 100}%`,
                background: timer <= 10 ? "#ef4444" : timer <= 20 ? "#f59e0b" : "#c9a84c"
              }} />
            </div>

            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.1)",
              borderRadius: 12, padding: "28px 28px 24px", marginBottom: 20
            }}>
              <p style={{ fontSize: 19, lineHeight: 1.65, margin: 0, color: "#e8e0d4" }}>
                {q.question}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {q.options.map((opt, i) => {
                let bg = "rgba(255,255,255,0.02)";
                let border = "1px solid rgba(255,255,255,0.06)";
                let textColor = "#c8c0b4";
                
                if (confirmed) {
                  if (i === q.correct) {
                    bg = "rgba(16,185,129,0.12)";
                    border = "1px solid rgba(16,185,129,0.4)";
                    textColor = "#6ee7b7";
                  } else if (i === selected && i !== q.correct) {
                    bg = "rgba(239,68,68,0.1)";
                    border = "1px solid rgba(239,68,68,0.35)";
                    textColor = "#fca5a5";
                  }
                } else if (i === selected) {
                  bg = "rgba(201,168,76,0.1)";
                  border = "1px solid rgba(201,168,76,0.4)";
                  textColor = "#f0d078";
                }

                return (
                  <button key={i} onClick={() => !confirmed && setSelected(i)} style={{
                    background: bg, border, borderRadius: 10,
                    padding: "16px 20px", textAlign: "left",
                    cursor: confirmed ? "default" : "pointer",
                    transition: "all 0.2s", fontSize: 16, lineHeight: 1.5,
                    color: textColor, fontFamily: "'Cormorant Garamond', Georgia, serif"
                  }}
                  onMouseOver={e => { if (!confirmed) { e.target.style.background = "rgba(201,168,76,0.06)"; e.target.style.borderColor = "rgba(201,168,76,0.25)"; }}}
                  onMouseOut={e => { if (!confirmed && i !== selected) { e.target.style.background = "rgba(255,255,255,0.02)"; e.target.style.borderColor = "rgba(255,255,255,0.06)"; }}}
                  >
                    <span style={{ fontWeight: 700, marginRight: 10, color: confirmed && i === q.correct ? "#6ee7b7" : "#887850", fontFamily: "'Helvetica Neue', sans-serif", fontSize: 13 }}>
                      {String.fromCharCode(65 + i)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {!confirmed ? (
              <button onClick={() => handleConfirm(false)} disabled={selected === null} style={{
                width: "100%", padding: "15px",
                background: selected !== null ? "linear-gradient(135deg, #c9a84c, #a08530)" : "rgba(255,255,255,0.05)",
                color: selected !== null ? "#0a0e1a" : "#555",
                border: "none", borderRadius: 8, fontSize: 16, fontWeight: 700,
                cursor: selected !== null ? "pointer" : "not-allowed",
                fontFamily: "'Helvetica Neue', sans-serif", letterSpacing: 1,
                transition: "all 0.2s"
              }}>
                CONFIRMAR RESPUESTA
              </button>
            ) : (
              <>
                {showExplanation && (
                  <div style={{
                    background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)",
                    borderRadius: 10, padding: "20px 24px", marginBottom: 16
                  }}>
                    <div style={{
                      fontSize: 12, letterSpacing: 2, textTransform: "uppercase",
                      color: "#c9a84c", fontFamily: "'Helvetica Neue', sans-serif", marginBottom: 10
                    }}>
                      {answers[answers.length - 1]?.isCorrect ? "✓ Correcto" : answers[answers.length - 1]?.timeout ? "⏱ Tiempo agotado" : "✗ Incorrecto"}
                    </div>
                    <p style={{ fontSize: 16, lineHeight: 1.65, margin: 0, color: "#b8b0a0" }}>
                      {q.explanation}
                    </p>
                  </div>
                )}
                <button onClick={nextQuestion} style={{
                  width: "100%", padding: "15px",
                  background: "linear-gradient(135deg, #c9a84c, #a08530)",
                  color: "#0a0e1a", border: "none", borderRadius: 8,
                  fontSize: 16, fontWeight: 700, cursor: "pointer",
                  fontFamily: "'Helvetica Neue', sans-serif", letterSpacing: 1
                }}>
                  {current + 1 >= total ? "VER RESULTADOS" : "SIGUIENTE PREGUNTA →"}
                </button>
              </>
            )}

            <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
              {answers.map((a, i) => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: a.isCorrect ? "#10b981" : "#ef4444"
                }} />
              ))}
              {current >= answers.length && (
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#c9a84c", animation: "pulse 1.5s infinite" }} />
              )}
            </div>
          </div>
        )}

        {phase === "results" && (
          <div style={{ paddingTop: 30 }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>{grade.emoji}</div>
              <div style={{
                fontSize: 56, fontWeight: 700, lineHeight: 1,
                background: `linear-gradient(135deg, ${grade.color}, ${grade.color}aa)`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 4
              }}>
                {score}/{total}
              </div>
              <div style={{
                fontSize: 14, letterSpacing: 4, textTransform: "uppercase",
                color: grade.color, fontFamily: "'Helvetica Neue', sans-serif", marginBottom: 8
              }}>
                {grade.label} — {pct}%
              </div>
              <p style={{ fontSize: 18, color: "#a09880", fontStyle: "italic" }}>{grade.msg}</p>
              {maxStreak > 1 && (
                <div style={{ fontSize: 14, color: "#887850", marginTop: 4 }}>
                  Racha máxima: {maxStreak} correctas seguidas 🔥
                </div>
              )}
            </div>

            <div style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(201,168,76,0.1)",
              borderRadius: 12, padding: "24px", marginBottom: 28
            }}>
              <div style={{
                fontSize: 13, letterSpacing: 3, textTransform: "uppercase",
                color: "#c9a84c", fontFamily: "'Helvetica Neue', sans-serif", marginBottom: 18
              }}>
                Resultados por Artículo
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {Object.entries(getArticleStats()).sort((a, b) => {
                  const numA = parseInt(a[0].replace(/\D/g, ""));
                  const numB = parseInt(b[0].replace(/\D/g, ""));
                  return numA - numB;
                }).map(([art, stats]) => (
                  <div key={art} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "8px 12px", borderRadius: 6,
                    background: stats.correct === stats.total ? "rgba(16,185,129,0.06)" : stats.correct === 0 ? "rgba(239,68,68,0.06)" : "rgba(245,158,11,0.06)"
                  }}>
                    <span style={{
                      fontFamily: "'Helvetica Neue', sans-serif", fontSize: 13,
                      color: "#c9a84c", fontWeight: 600, minWidth: 56
                    }}>{art}</span>
                    <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 2, transition: "width 0.5s",
                        width: `${(stats.correct / stats.total) * 100}%`,
                        background: stats.correct === stats.total ? "#10b981" : stats.correct === 0 ? "#ef4444" : "#f59e0b"
                      }} />
                    </div>
                    <span style={{
                      fontFamily: "'Courier New', monospace", fontSize: 13,
                      color: stats.correct === stats.total ? "#10b981" : stats.correct === 0 ? "#ef4444" : "#f59e0b",
                      minWidth: 32, textAlign: "right"
                    }}>{stats.correct}/{stats.total}</span>
                  </div>
                ))}
              </div>
            </div>

            {answers.some(a => !a.isCorrect) && (
              <div style={{ marginBottom: 28 }}>
                <div style={{
                  fontSize: 13, letterSpacing: 3, textTransform: "uppercase",
                  color: "#ef4444", fontFamily: "'Helvetica Neue', sans-serif", marginBottom: 16
                }}>
                  Respuestas incorrectas — Repaso
                </div>
                {answers.map((a, i) => {
                  if (a.isCorrect) return null;
                  const rq = questions[i];
                  return (
                    <div key={i} style={{
                      background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.12)",
                      borderRadius: 10, padding: "20px", marginBottom: 12
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                        <span style={{ fontSize: 12, color: "#c9a84c", fontFamily: "'Helvetica Neue', sans-serif", fontWeight: 600 }}>{rq.article}</span>
                        {a.timeout && <span style={{ fontSize: 12, color: "#f59e0b" }}>⏱ Tiempo agotado</span>}
                      </div>
                      <p style={{ fontSize: 15, lineHeight: 1.5, color: "#c8c0b4", marginBottom: 10 }}>{rq.question}</p>
                      {!a.timeout && (
                        <p style={{ fontSize: 14, color: "#fca5a5", marginBottom: 6 }}>
                          Tu respuesta: <span style={{ textDecoration: "line-through" }}>{rq.options[a.selected]}</span>
                        </p>
                      )}
                      <p style={{ fontSize: 14, color: "#6ee7b7", marginBottom: 10 }}>
                        Correcta: {rq.options[rq.correct]}
                      </p>
                      <p style={{ fontSize: 14, color: "#8a8070", lineHeight: 1.5, fontStyle: "italic" }}>{rq.explanation}</p>
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", paddingBottom: 40 }}>
              <button onClick={startFullQuiz} style={{
                background: "linear-gradient(135deg, #c9a84c, #a08530)",
                color: "#0a0e1a", border: "none", borderRadius: 8,
                padding: "14px 28px", fontSize: 15, fontWeight: 700,
                cursor: "pointer", fontFamily: "'Helvetica Neue', sans-serif", letterSpacing: 1
              }}>
                REPETIR 50 PREGUNTAS
              </button>
              <button onClick={startQuiz} style={{
                background: "transparent", color: "#c9a84c",
                border: "1px solid rgba(201,168,76,0.4)", borderRadius: 8,
                padding: "14px 28px", fontSize: 15, fontWeight: 600,
                cursor: "pointer", fontFamily: "'Helvetica Neue', sans-serif"
              }}>
                25 ALEATORIAS
              </button>
              <button onClick={() => setPhase("intro")} style={{
                background: "transparent", color: "#887850",
                border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8,
                padding: "14px 28px", fontSize: 15,
                cursor: "pointer", fontFamily: "'Helvetica Neue', sans-serif"
              }}>
                INICIO
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        * { box-sizing: border-box; }
        button { outline: none; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
