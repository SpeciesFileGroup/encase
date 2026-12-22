import type { ContainerItem, Container } from '@/types'
import { hasSameCoordinates } from './hasSameCoordinates'

export function getContainerItem(
  coordinates: number[],
  container: Container
): ContainerItem | undefined {
  const [x, y, z] = coordinates

  return container.containerItems.find((item: ContainerItem) =>
    hasSameCoordinates(item.position, { x, y, z })
  )
}
