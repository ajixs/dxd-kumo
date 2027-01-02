<script>
  import { TagInput } from '@dxd/kumo';
</script>

<div class="w-full max-w-md">
  <TagInput
    defaultValue={['uno']}
    label="Etiquetas"
    labels={{
      input: 'Agregar etiqueta',
      removeValue: (value) => `Eliminar ${value}`,
      invalidValue: (value) => `${value} no es valido.`,
      maxValuesReached: (maxValues) => `Maximo de ${maxValues} etiquetas.`,
    }}
    maxValues={3}
    placeholder="Agregar una etiqueta"
  />
</div>
