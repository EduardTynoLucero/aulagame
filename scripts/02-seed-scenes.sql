-- Insert the 5 scenes for El Misterio del Aula 404
USE aula_404_game;

INSERT INTO scenes (scene_number, title, description, question, correct_answer, answer_type, hint) VALUES
(1, 'La Puerta Cerrada', 'En la pared hay una nota misteriosa que te dará la clave para abrir la puerta.', 'El número de esta puerta es el doble del día en que se celebra el Día de Pi.', '28', 'number', 'El Día de Pi se celebra el 14 de marzo. ¿Cuál es el doble de 14?'),

(2, 'La Biblioteca Secreta', 'Hay 3 libros con títulos misteriosos. El año correcto te abrirá la caja.', '¿Cuál de estos años es el correcto?', '2001', 'multiple_choice', 'Piensa en cuál de estos libros tiene el año más futurista en su título.'),

(3, 'La Clave Binaria', 'En la pizarra hay un código binario que debes descifrar.', '¿Qué letra representa este código ASCII: 01000011?', 'C', 'text', 'Convierte el binario a decimal y luego busca la letra correspondiente en ASCII.'),

(4, 'El Código Numérico', 'Cada número representa la posición de una letra en el abecedario.', 'Descifra este código: 16 - 18 - 15 - 6 - 5', 'PROFE', 'text', 'P=16, R=18, O=15, F=6, E=5. ¿Qué palabra forman?'),

(5, 'El Teclado Mágico', 'La pregunta final que te liberará del aula misteriosa.', '¿Cuál es la única palabra en español que tiene cinco letras y al quitarle una sigue sonando igual?', 'CINCO', 'text', 'Piensa en números escritos en letras. ¿Cuál suena igual sin una letra?');
