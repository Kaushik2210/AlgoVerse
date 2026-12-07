class Solution:
    def isValidSerialization(self, preorder: str) -> bool:
        slots = 1  # number of open "slots" available for the next node
        at_start = True

        for char in preorder:
            if char == ',':
                if at_start:
                    return False
                at_start = True
            elif at_start:
                if slots == 0:
                    return False
                # A real node consumes one slot and opens two.
                slots += -1 if char == '#' else 1
                at_start = False

        return slots == 0 and not at_start
