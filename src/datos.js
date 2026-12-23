const p = (id, nombre, destino, dias, precio, fecha, cupos) => ({ id, nombre, destino, dias, precio, fecha, cupos })
export const paquetes = [
  p(1, 'Uros Express', 'Uros', 1, 35, '2027-01-05', 20),
  p(2, 'Amanecer en los Uros', 'Uros', 1, 50, '2027-01-08', 15),
  p(3, 'Taquile Full Day', 'Taquile', 1, 80, '2027-01-12', 30),
  p(4, 'Uros y Taquile', 'Taquile', 1, 95, '2027-01-15', 25),
  p(5, 'Amantani Vivencial', 'Amantani', 2, 160, '2027-01-20', 18),
  p(6, 'Uros, Amantani y Taquile', 'Amantani', 2, 190, '2027-01-25', 30),
  p(7, 'Taquile Textil', 'Taquile', 2, 150, '2027-02-02', 16),
  p(8, 'Pachatata al Atardecer', 'Amantani', 2, 175, '2027-02-10', 10)
]
