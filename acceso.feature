Feature: Acceso biométrico a la BAI
  Como usuario registrado en la base de datos de la universidad
  Quiero identificarme con mi huella dactilar
  Para ingresar automáticamente a la biblioteca

  Scenario: Identificación exitosa del estudiante
    Given que el estudiante tiene su huella registrada en el sistema institucional
    When el sistema detecta la huella en el escáner de la entrada
    Then el sistema debe permitir el acceso y abrir la puerta de la biblioteca