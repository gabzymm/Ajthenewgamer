'use strict';
const TEX={"grass_block_side": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAeFBMVEWcy2yXxmeTwmOSwWKQv2CNvF2KuVp/v1V+vlSDslOBsFF2tkx1tUt0tEpzs0lxsUdwsEa5hVxvr0VtrUNsrEJrq0FqqkBpqT9oqD5npz2Hh4dmpjxkpDpiojhhoTdgoDZfnzVXly2WbEpQkCZsbGx0WER5VTpZPSnN78OwAAAAnElEQVR42jWNCw7CMAxDw/8/CBuMbTBGGPb9b4hbQRtZT3Gfaodd0XXnoVrvrk3dv0vbV8vthrfHMJ0XfdVcbEG71zzxsJpN+HrSOJJHkgNLgoQFwhkQc0QQBkYISEADN1e2Ak+jyhKHlGDOsJS6FCNZhkg2oZMlLbIfdJfUwrKoZpRCjSnzBj8pKfgg1U6ZYYlAheP/ratuocjvvsNMH5BFYTKgAAAAAElFTkSuQmCC", "grass_block_top": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAAAAAA6mKC9AAAA8UlEQVR42gUAWW+CMPj7yXuZ0ylHOWwpR6EFC0ERh8gh+ELGEl9mwh8zEC9iv2eaVxwodpoPHxKvlJmeGVp3E4uHXah8xXJIGMbndsRf+gwrm8ooU7hm+pK5jQI/5mgODzI8P/XmrhIfsnR9Q4ckxwkx1ySIQT3WITepZuHfIWokA4ZPbri7WnLEiJVaB00+9wMaj1NvcFsUKkjjz/fSXscR74KJIcgLWRtzIF6bxmREMrDGfSUt7kjubSdNofCUiGaR/U0jqpzrjQTUrriSoeUi2rwk7QOqy2s73WOhJgnuTu4G7ANxrmksgv9dZ4WkeAPz+JNw8txdwAAAAABJRU5ErkJggg==", "dirt": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAFVBMVEW5hVyHh4eWbEpsbGx0WER5VTpZPSnqDkA3AAAAbklEQVR42hXLwQnDQAwEwOVA7uDyNgq6AtJD/mLD6m0Muv5LCJ7/YES6OhNsvjLGhpXJtA1vW+nMQJy31o+Ncu4uJUwzDSQE13I5giyGGuxqCQTTxnX4RPDkJ+5ChZskgPp6HemIqwp8+ojp8voDZ2EdYwBe7AYAAAAASUVORK5CYII=", "stone": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAAAAAA6mKC9AAAAZElEQVR42jWNsQ0AMQjEGJcB3HsEr/xSkncBOgkfUyXIguoo4mEXGdkFFvBdlGmpwKCAWIWOeYFladCK4n2BXZZn6vR3dsXRfLnKWfFoXmtUrX81AiboaZ9u4I1G8KdqPICl6AdyLn2NfcJFIAAAAABJRU5ErkJggg==", "cobblestone": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAElBMVEW1tbWmpqaIh4hubW1hYWFSUlLm8qFQAAAAcUlEQVR42gVAARGDMAz8MAMjh4CSLwIWIgDSIGAD/1p2iPk5pTfFOW3QLR3nGrrGQxSLTL1wp2TJ3PF6W/yaOjSV9eEB2y3a4omQPSerG4f6biMXkP0a8X2DMdpytQkuIWuY49CuziJmclhoIcsjUvgH41gVHD61kt4AAAAASUVORK5CYII=", "oak_log": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAElBMVEWYeEmRcUJ0WjZfSitMPSY4Kxj0FtFUAAAAaklEQVR42hXGQRHDMAwEQI1VBJINwLoTgLgEaiHohD+YOPtaoaXl3BBqas6C5DeVPBkgkOXSkVDQxKpT+8kqX2ZvbrvCYcJ/XHA3iV8sdLslJhI84UnLVvIJH5qxpJXRGSG2Y5D7TXXGxgPEiBE7ybf/RAAAAABJRU5ErkJggg==", "oak_leaves": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAD1BMVEUAAAC5vLmYmZh3dXdoZGjJX6haAAAAAXRSTlMAQObYZgAAAGlJREFUeNoFgAERwyAMAD8pAtJ0AgIYaAEBbI1/TTtSNOaPiyCHDqkwtVvIia7tHzB6p1IatFtW8gazuB93e1j7tBwy8PJtR4+OkW+0cDR2exThSqQeASMalo9QZe2iV8XcmbgRp5W8Rf/WMg1MmmHulQAAAABJRU5ErkJggg==", "oak_planks": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAFVBMVEXCnWK4lF+vj1WfhE2WdEF+YjdnUCyo+21oAAAAcElEQVR42g3CARXDIAwFwM/DAAk1kGQCVoKDDQeAA+JfQnvvwAV4XyD9CSk5hMS8yYUxR6wTG+WLjKQ3hFtvQgwX/RCbI9aIWHOjJMWrgonMzTqSuqt6RcwRZ+xALqkiJ0DJ7WZWWONO5o6zz3+ciAdixhUFVj2uwQAAAABJRU5ErkJggg==", "diamond_ore": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAHlBMVEXV//Z359GNrbGioqIe0NaPj49/f390dHQjlphnZ2fHnuD/AAAAiElEQVR42gVAMQrCMBR93sChg45WmgsI4lwQM4qShK5C3sdRoT9kLTi42SEtva3AR9GcogO1OC+LQpbzc84bwvlmHHyToMzFaCCi/Layyj3StbLGkujKvl5u8YCx9XmlDHiY6WWH+xGTXkrdzQlkdGH8eEg3hXVlA9zuq6e2IeTtfDRJQbIn6f6qxS+NaJn2aQAAAABJRU5ErkJggg==", "crafting_table_side": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAANlBMVEXY2Ni1tbXCnWK4lF+vj1WfhE2WdEF+YjdnUCxzOSBLKxhBIw44IRYmIBIoHgsbFg0ZFAwRDggHqts1AAAAjklEQVR42iWOUWrDUBADZ3bX0BQKvf85S4nr+inGkT70MQjG75+Ez1PSv+BXEWv2hn6WFgXJWs/uXWQxDOFGRsJw9AkUB4oUrkc/uq6QLIZKX4UgwtDZ//dptkBk+GPNXnUt4H0xVtExwhDbAkLeHluCbhwRm+FcwdujT/MxBIsUEpVBsxRQgXmzTMYIeQECSEV25ZikVAAAAABJRU5ErkJggg==", "crafting_table_front": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAANlBMVEX////Y2Ni1tbXCnWK4lF+vj1WfhE2WdEF+YjdnUCxzOSBLKxhBIw44IRYoHgsbFg0ZFAwRDggy6vjwAAAAlElEQVR42h2OQW7DQBDDKO04hdse+v9vtk1sxx4F2YsOIkBQP/8Jn5fIuIO+TeTaB4zNkjEk3Zu9C9EURZhIA06K57gA8+TrsTaFej0iY1h5H45DIPwxDSNM/ZJNmOLg1rQ5AE6M+/eM7eEbGBMRC0IypUuC9HZp7AvF1UGzY1w5PmaniRHRAoWUlgDNrUyWkVIEeQEDCkhYTUzCNgAAAABJRU5ErkJggg==", "furnace_front": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAJ1BMVEXFxcWwsLCoqKidnZ2RkZGFhYV3d3doaGhdW1tQTk48OzshISERERGSYbg8AAAAkklEQVR42hXMMQ4BQRQG4H/ePK19s7ZQySIKhVa/kagV4i6u4AYSrWicwBkUTsAWKpF9M5Vuxu53gM8cId4loxxfAUkwINfErHmGmjXsBOk05dQbA9i8SSZQxQjsERVhmFiuZw+TrxnFUssaGX9uHq05U04r3OHY0L7C9/AjM6uAYgsi2z0LoX6pgNpgLja1jzz+JRswSzUDGt4AAAAASUVORK5CYII=", "torch": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAUUlEQVQ4y2NgGAWDHPy/wfD/fz/Df/IN+D/9PwiQbcD8+oD/ueFm5BswtdTtf6irHmUucDJVoswAilxAsRdAAWhrIEuZF6z1pClzgbmWOF4DAKo0LKGREL3rAAAAAElFTkSuQmCC", "sand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAElBMVEXt68vn5Lvj27Daz6PVxJbRuopf1Q47AAAAZklEQVR42gVAwQ3CMBCzQPyRukEcBqjP/dNzWAC6/ywIm0y2GrH72h47eJ1VdqDpOdqF3FuqCK7BzApOv7N+Nlyx126E+nQYbKl1uCYOWcVLWMWMlSDdfnIJ5EtSBdKN5LdADrnIP0wTGY7btIheAAAAAElFTkSuQmCC", "gravel": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAGFBMVEWwrq6xoqKXl5eWjo6JgX6Bf39ya2lkW1tYVrIwAAAAe0lEQVR42g3GwRECIQwF0D/MWIENODtk7YC7DOFulqQANFCAsvXrOz18Uxd3MZBptVUydNZCbf+HueveFO9ncp3CWK+zUCBD/Wjo8VRsHKkNjYjkra6bo41gxMbwHKcY36ExXwaLwVjlkTZBmdIONULmMo4yM/zqyuz+A5MJJSnE6Mt8AAAAAElFTkSuQmCC", "bedrock": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAAAAAA6mKC9AAAAcElEQVR42jWPMQ0DQBSFvpazgBgEPFHYbdKmCwth4AZgM0E8ttai9pDjwQNCzZ1tPlMAvEcAwmrjUFF4X3A190e8U/EnkXkrQVeruq8TmUC7LVY8qsE9FVy51TuBCQsAby2fwMPVbcI/An9zNdwD9wFD0lUf95ycGwAAAABJRU5ErkJggg==", "obsidian": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAD1BMVEU7J1QnHj0QDBwGAwsAAAFbDTSxAAAAaUlEQVR42gVAARGAMAj8mUA3AzhYAOUJoED/TB68Ut/xNLiFb9wVhfPpaybePs3KHJ+sqmRCVpCNBbG9+ekJvySq3hPVZI7qgl56aBihTmPph+Cyu4ng3kJ2vRSHMoQ+8FGHLU9o5FwkfyEoFb7iY82bAAAAAElFTkSuQmCC", "glowstone": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAGFBMVEX/////8Nr72nTMhlSIaDmFUClzTiZvRSL4eflzAAAAhElEQVR42gVAMQ6CMBR9eAL9HVzFL7qKseksCKwkBboaU+0BWn6vT8AushnVBDJ/m2oysGkWHzhhaNl9rvkNuR9MqTxhLal66NcOIZ6N8/aGS7CSqi6CptWPJCcoTc9apQY68hwrGZC7VA7m18Oz7DmRQ1McG/0tDFrSkjst6HmhJWS/AZj7Ijq1nAKuAAAAAElFTkSuQmCC", "bookshelf": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAV1BMVEW1tbXMpmy8mGKzjFGomwqJiYmfhE2bd0J1jhGJfgh8Yj4Rjmtecg0xY6NVaAlpVDMxW44Ma1BJSUkqTnq8FhZ3MAc/Pz+RERFjKAVBMRo2KhUsIhMnHhFXZPHoAAAAo0lEQVR42gWAgUpCUQyGv22/x0iRoHr/1xNUoqsRHc+2UARGJDRgneITGoPGH/FyFt0UDpfdW0YjZdEBX8sKvqWZBjxOSABTDrGKm1YXiYswixp9ymbkeErXpsF+6RuGtESjZTQY8SfecWrzo1nhfRYzuI+ldO5+MKTr7gjAc7+0jb3mR0x4VbHgZy45BensMuEwNkVUjZwzRsjDUV5oMKMBg3/odFPa5sE2/wAAAABJRU5ErkJggg==", "tnt_side": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAHlBMVEX////d2dnOzs6+srPqQxjbLxqRLRGxFSc3NlYbGjwg8AI1AAAATUlEQVR42mNwCYdAhtAyCMTHYBJUEhRSFBRgYOyY2KQp0anAIKyp1KGh2CjIwCQh2NihNMmQgVFTsUlTaaICgzEUMJSnQSA+k8vLIBAAaGUqJHBby+wAAAAASUVORK5CYII=", "pumpkin_side": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAElBMVEXjpkvjih3EbxSrYRKgVgt+PQ4lU0gnAAAAZElEQVR42kWJwQ2AMAwDHfNGTRkAlaoLgNh/B1ZgAMgEBEqRsB8+nZlLLkteC0/zI1hvdAunH2KcXV2wX0SQiGhKtDjhjT6jL/xGMYKQp/BqtF1SSTQS3faskIOmDFKIRHBCugHIDxd0QHyP3wAAAABJRU5ErkJggg==", "diamond": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAIVBMVEUAAAD////V//ah++hK7dks4NggxbUaqqcckZoRcnoUXlN/hNeyAAAAAXRSTlMAQObYZgAAAF1JREFUeNpjwApmzoTQnIJCE8CMiS5GWWABEWNltwVghpCQC4gx0dHFuKwKxHByNm4DM8SMTdpBjEku5eVpXUAGl3taWtkCECM8La0YxGBY4WKcBTaZa9WqBUg2AwByXRcdUQ3W3QAAAABJRU5ErkJggg==", "diamond_pickaxe": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAHlBMVEUAAAAz68srx6wnspqJZydoTh5JNhUOPzYoHgsIJSBDqdTeAAAAAXRSTlMAQObYZgAAAEZJREFUeNpjwArKywvANLuQsXoqmFU509iDAQKSLCE0W4TRBDAjpWHyBIgAw+QJEAGGSRMgAgwTJ0AEGDihAlAtUEYHms0AO88PQ5cytswAAAAASUVORK5CYII=", "diamond_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAJFBMVEUAAAAOPzYIJSAz68uk/fArx6weincVY1VoTh5JNhUoHguJZycazUdMAAAAAXRSTlMAQObYZgAAAExJREFUGNN1jsENwDAMAgGndpLuv29/jZFa/+4QwkA/ks5jyPky8cHxwyQAxslZNAaYiux9Zlb4A0XjNcVu1r0hvYacGwB0Rq0OSC4ehwkBE0lygnsAAAAASUVORK5CYII=", "cake": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAM1BMVEUAAAD//f7/+OL15sbVyKzwc1rHYSS4XSevWCPoNTWnUyCXSRrTIS2NQySwITJvMhg9HQvvivntAAAAAXRSTlMAQObYZgAAAHZJREFUeNptj0ESxCAIBIVhNRJd8//XZsBUTmkPVLfFgfKJPbwKTbCTQeQvYwiBhVN1/PrgjGIqomJ9GEdXy40e6xo/iKAqSaczLGgCGn2VdWKH7VdZ07Fd4TPC2ZrDm09MdwaW2uIdh/uks6xWKxOVnlwPn5ff7TkEkIU9dpsAAAAASUVORK5CYII=", "golden_apple": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAHlBMVEUAAAD+/+b2+JLq7lfsy0XbohOyZBF1KAJUJAlUEglKVtcNAAAAAXRSTlMAQObYZgAAAFxJREFUeNpjQAHsMEYGjFEAodjS2wvAdGBESjiIlWokKGRaDmIYGxs7h4MYzs4uzp5ARmmIa0gwmBEa6hocCTI21DXUdQKIkRrqEgZiMEwLS81kAAHO8soJSC4AAKL1E97Kij+BAAAAAElFTkSuQmCC", "emerald": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAIVBMVEUAAADb/+uv/c2C9q1B84QX3WIAqiwAlSkAexgAUwAALQC5+lfcAAAAAXRSTlMAQObYZgAAAENJREFUeNpjwApmzoTQnCKuE8CMiSpuUWABIRW31AUghmqQWhmUYdaGxgg2a4UyPEpBDIZpFe1WEAPTgTJgsGoVVpsBDRwS6h42ddsAAAAASUVORK5CYII=", "diamond_axe": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAIVBMVEUAAAAz68srx6wnspqJZyceindoTh5JNhUOPzYoHgsIJSBnmo+OAAAAAXRSTlMAQObYZgAAAEBJREFUeNpjQAEcDVBGowRUQFgDKmBsngBmLFQOngBmcC03tYLIlU2GMNg9uRZABCYwQAQyGSCgBJcAw0wGVAAAdKIMO6K/xjAAAAAASUVORK5CYII=", "wheat_seeds": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAVUlEQVR42mNgGAXYwSOB/ySJo4PMDRb/STYcGeg58/zHZzheC9BtACl2KVL5j2w4PgvgBqyB2kJYAw7biNaE7ncMjUheArkqH8k7JLmIZO+QpWFoAgAY9DgM7ldwswAAAABJRU5ErkJggg==", "carrot": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAIVBMVEUAAAD/wXf/pz//jgkzvjDTag0fmhysOQADZwN1KAIAUACpRFtLAAAAAXRSTlMAQObYZgAAAFlJREFUeNpjQAYsbjBWSgOYyeaR0ubBAAIZHikJYMbkiLYVIJrdSHVWWwOIoagcuQIkVCpoWtkBkipSDp3FAZIJMq1kYAAxTCMngBnF4SAapHYmAwTMZEAFAGk6EunKqLlxAAAAAElFTkSuQmCC", "compass_00": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAoklEQVQ4y82Tyw2AIBBEKUKjXXCiDGMHnKiEaqjCOuhmzZAMQVw/RzaZoMvMCwIaM2Q550TT72BKqSjGKN77Or6C1mWpZpistRehh3kIXjWsBZ9AFwhensIhBBXyC7Bvm8g0lfETgE3TIAD0YezTDYAmqw0c81yf4YGwIhWQcy5iYVXs8SgRvgHaz2CAId4JHqEabiEtqAdw/vNG0thrzB/vBGBOD7CWHulfAAAAAElFTkSuQmCC", "experience_bottle": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAt0lEQVQ4y2NgoCX4+r///40nUWBMluZAG+b/uopMYJokQ2CaYRhkCAgTbQhIIUUGwAwBaboANYzkcIB5Ywc5BiBrLtpg9n8VKYYgaz75f+L/yA3hYEOIcglIM8jfW4GKTgPZIM2WE3zghhwgZAiy7UeAbJBm9VJrMA0yYCc0YHEaAIs+mN+RDTjwf+r/7aQagOyFE0AX7SJkADZDQBgUmDuI0YwtJcJSIQiDwoiklAjCIE0wjE0dAJs0FKvHezfcAAAAAElFTkSuQmCC", "ender_pearl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAIVBMVEUAAACM9OIszbE0mYglhHQbe2sQXlELTUIMNzAGOTEDJiC5a2thAAAAAXRSTlMAQObYZgAAAFtJREFUeNpjwAo4OqB0swmE1WyS5rIAJGAiVJ7mBWIYas4szwLJOM1aNb0MKLc4HchwAzKWgBhmQAaXe+XMIisGIMOtvFwRpJhhabozUAYktCxtFZACsVYh2wwA2BYa2KT1S0MAAAAASUVORK5CYII=", "totem_of_undying": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAHlBMVEUAAAD9++747qXq24TRp11B5n/Fh0IAu0agWyOFQA8RGs9sAAAAAXRSTlMAQObYZgAAAGZJREFUeNpjQAIcHR0NYEazsbEFmDFZUMkSzJjiZOIJZkwMcYwEM6YWqlaCGdOcTDLBmjuTzWYADeAwmeyWkpkygYFhZpOQscdMsIEuLplgxTM6OjrBDE63tAlQRgqEwTBzJgMDAwCBcRls3IDM1wAAAABJRU5ErkJggg==", "filled_map": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAeElEQVQ4y2NgGBJg+QqP/yBMtuZXr47/v3V3FWmGwGwFafzz5xMYgwwiyhCYrTCNyBhkYHuH5X+ibcWGQWowDIFpxGUzuitQDCFFMywsMFwAEiBkCCw2cIYBPkNgtuLUjMsQEL37YDlhjdgMgWkkSTOyIWRppDsAABifRorVNHrHAAAAAElFTkSuQmCC", "writable_book": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAMFBMVEUAAADe3t7W1tbKysq3t7etra2ZmZl/f39sbGxbW1t1Mh5sLBldIhBNGAc5EAMWEAVwwMc9AAAAAXRSTlMAQObYZgAAAHVJREFUeNpjQALCAe8egGhmQbnTa8EMccFVuy4AGU+Ni+NWA4XenQoMlHsFFLqzerGE1LvVbxnundplYbr63QSGez6rBRvfpSQw/FE5FdiY4vaWgf+Qz+Nmt3f/GYBCKRZvgTRQyO0FiAYKgfkgof8MH5DcAABzoDDwD9IkHAAAAABJRU5ErkJggg==", "name_tag": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAJFBMVEUAAADg7+/E1tbmx4ytvLzOrG2Nm59ahJl6cWJ6b2BqYVJcRBeILO9mAAAAAXRSTlMAQObYZgAAAFtJREFUeNpjQAWCLhCaUVDEAcIQSwMzuBQT2BNAjKVOG8AMrmCXaLYCIGOxZUp0OkjAuKM1GixgbGG6ASRgYWEcDdZi3AEWYFjcDBFgWGoBEWDgiohmgIDdEAEA4s8U0Gw0/8QAAAAASUVORK5CYII=", "nether_star": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAHlBMVEUAAAD9/6ja4uLg4nfL1ta5ycnS0gCIpKRkkJBVa2uOynhjAAAAAXRSTlMAQObYZgAAAEpJREFUeNpjwA4aoDRHJZTRrj4BwmgVhTA6SkQqQSyOUhcR10qQCkXBZMHwCSARV9NwsL6ZJaKVENVTxaHap7tDGZyVDFAwAdliAFlNENjnSBVaAAAAAElFTkSuQmCC", "gui_heart_full": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAOUlEQVR4XmNgIAX8Fxb+D8LobFQFJ06AJdAxqiIcGK5oNxZJEAaJwxVhU4ihAAZgCnEqgAGCCnABALrRSFdXao4/AAAAAElFTkSuQmCC", "gui_food_full": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAUUlEQVR4XmNgIAVc0dL6v0lC4j+6OByAFNzf2P8fRO9oicCuEGQCTMHcXGfcChNtpP9XB+qCFYEwujwcwBSCMLocVvDo6iriFP7/foc4hSAAAGW1LqFA6WVMAAAAAElFTkSuQmCC", "poppy": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAcUlEQVQ4y2NgGAW0B28NdP7PVpL6T5bG/aqaYM0w9kU2TtI0lygzg2mSXQHSgIzJ8gLIZgU3tf9qUar/yQ5AsXYGBq9+DfIMEEhGNQDEJwuADCBZM7LftQu0wAaA+CSFB8iQaFczMA3CZDkf5hJ8BgAAxodHN8UEDfgAAAAASUVORK5CYII=", "dandelion": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAUklEQVQ4y2NgGAXDHfx/4/8fhMnW/O+a5f+Pc1VJNwSkAaZxb5YS2CCyDCFbMwyI17D8B2GyNHr1a/wPXa0Lpsm2HWYACJPlEpABZHsDBIixGQCyM01OrS9sngAAAABJRU5ErkJggg==", "oak_sapling": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQBAMAAADt3eJSAAAAG1BMVEUAAABXrT9Ajy9/YTlwUy4fZRlaPx4QUhBMMhRxFB0lAAAAAXRSTlMAQObYZgAAAHBJREFUeNpjQAVMEIqRIZQBBAoUGYrdGRgYGFyCyk3SGBgYhEQdStwCQSpUzFgchAQYQHItDIwgBmuJEHsAAwMDm1ugYkgGAwODakiKhVurAgOTEpuIRwaTAkibqpMAA4jBJOEIokDKPQSgjAwGBgYArKANopKCfzUAAAAASUVORK5CYII="};
document.documentElement.classList.remove('no-js');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOTAL=8;
const stageNames=['Title Screen','Chapter 1: Friends Since 2025','Chapter 2: Grow a Garden Duo','Chapter 3: Birthday Robux','Chapter 4: A Minecraft Account','Chapter 5: Crafting','Chapter 6: A Letter For You','🏆 Quest Complete!'];
const hints=['Click Start to begin!','Charge the totem to unlock Next!','Grow the plant to full bloom!','Crack the cake open!','Mine 2 diamonds!','Place all 9 ingredients, then craft!','Open the letter and read it all!','You did it, legend! 🎉'];
let stage=0;
const done=[true,false,false,false,false,false,false,true]; // stage0 done via Start; finale always "done"
let muted=false, audioCtx=null;
/* ---------- sound ---------- */
function tone(freq,dur=.12,type='square',vol=.05,delay=0){
  if(muted)return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const t=audioCtx.currentTime+delay,o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(vol,t);
    g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+dur);
  }catch(e){}
}
const clickSnd=()=>tone(660,.07,'square',.04);
const popSnd=()=>{tone(523,.1);tone(784,.12,'square',.05,.07);};
const levelSnd=()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.16,'square',.055,i*.09));};
/* ---------- fx ---------- */
const fx=$('#fx');
function burst(x,y,imgs,n=12){
  if(reduced)n=Math.min(n,4);
  for(let i=0;i<n;i++){
    const im=document.createElement('img');im.className='particle';im.alt='';
    im.src=imgs[i%imgs.length];
    const a=Math.random()*Math.PI*2,d=70+Math.random()*150;
    im.style.left=x+'px';im.style.top=y+'px';
    im.style.setProperty('--dx',Math.cos(a)*d+'px');
    im.style.setProperty('--dy',(Math.sin(a)*d-50)+'px');
    im.style.setProperty('--rot',(Math.random()*260-130)+'deg');
    fx.appendChild(im);setTimeout(()=>im.remove(),1000);
  }
}
function burstAt(el,imgs,n){const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,imgs,n);}
function coinRain(){
  const imgs=[TEX.emerald,TEX.diamond,TEX.golden_apple,TEX.nether_star];
  const n=reduced?8:42;
  for(let i=0;i<n;i++){
    const im=document.createElement('img');im.className='coin';im.alt='';
    im.src=imgs[i%imgs.length];im.style.left=(Math.random()*96)+'vw';im.style.top='-60px';
    im.style.animationDelay=(Math.random()*.8)+'s';
    fx.appendChild(im);setTimeout(()=>im.remove(),2900);
  }
}
function orbsToBar(el){
  if(reduced)return;
  const r=el.getBoundingClientRect(),bar=$('#xpFill').getBoundingClientRect();
  for(let i=0;i<7;i++){
    const o=document.createElement('span');o.className='orb';
    const sx=r.left+r.width/2+(Math.random()*70-35),sy=r.top+r.height/2;
    o.style.left=sx+'px';o.style.top=sy+'px';
    o.style.setProperty('--dx',(bar.left+bar.width*(stage/TOTAL)-sx)+'px');
    o.style.setProperty('--dy',(bar.top-sy)+'px');
    o.style.animationDelay=(i*.07)+'s';
    fx.appendChild(o);setTimeout(()=>o.remove(),1250);
  }
}
function shake(){if(reduced)return;document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake');}
/* ---------- toast ---------- */
let toastTimer=null;
function showToast(title,icon){
  $('#toastTitle').textContent=title;
  if(icon)$('#toastIcon').src=icon;
  const t=$('#toast');t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400);
}
/* ---------- HUD / hotbar / dots ---------- */
$('#heartsRow').innerHTML=Array(10).fill(`<img src="${TEX.gui_heart_full}" alt="">`).join('');
$('#foodRow').innerHTML=Array(10).fill(`<img src="${TEX.gui_food_full}" alt="">`).join('');
const hotbarItems=[
  ['diamond_pickaxe','Diamond Pickaxe — the quest begins ⛏️'],
  ['totem_of_undying','Totem — friends since 2025 🤝'],
  ['wheat_seeds','Seeds — Grow a Garden days 🌱'],
  ['cake','Cake — birthday Robux 🎂'],
  ['diamond','Diamond — a Minecraft account 💎'],
  ['nether_star','Nether Star — crafted: best friend ⭐'],
  ['writable_book','Book — the letter 📖'],
  ['golden_apple','Golden Apple — legendary friend ❤️'],
  ['torch','Torch — you light up the server 🔦']];
const hotbar=$('#hotbar');
hotbarItems.forEach(([img,label],i)=>{
  const d=document.createElement('div');d.className='slot'+(i===0?' filled selected':'');
  d.setAttribute('role','listitem');d.tabIndex=0;d.title=label;
  d.innerHTML=`<img src="${TEX[img]}" alt="${label}">`;
  const pick=()=>{$$('.slot').forEach(s=>s.classList.remove('selected'));d.classList.add('selected','bounce');
    setTimeout(()=>d.classList.remove('bounce'),520);
    $('#hotbarLabel').textContent=d.classList.contains('filled')?label:'🔒 Locked — finish more chapters!';
    tone(700+i*55,.09);};
  d.addEventListener('click',pick);
  d.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}});
  hotbar.appendChild(d);
});
function fillSlot(i){const s=hotbar.children[i];if(s&&!s.classList.contains('filled')){s.classList.add('filled','bounce');setTimeout(()=>s.classList.remove('bounce'),560);}}
const dotsEl=$('#dots');
for(let i=0;i<TOTAL;i++){const d=document.createElement('span');d.className='dot';dotsEl.appendChild(d);}
/* ---------- stage engine ---------- */
const stages=$$('.stage'),backBtn=$('#backBtn'),nextBtn=$('#nextBtn');
function refreshChrome(){
  [...dotsEl.children].forEach((d,i)=>{
    d.className='dot'+(i===stage?' current':(done[i]&&i<stage?' done':''));
  });
  $('#xpFill').style.width=(stage/(TOTAL-1)*100)+'%';
  $('#xpLevel').textContent=2025+stage;
  $('#chapterLabel').textContent=stageNames[stage];
  $('#navHint').textContent=done[stage]?(stage===TOTAL-1?hints[stage]:'Unlocked! Hit Next ➜'):hints[stage];
  backBtn.disabled=stage===0;
  nextBtn.disabled=!(done[stage]&&stage<TOTAL-1);
  nextBtn.classList.toggle('pulse',done[stage]&&stage<TOTAL-1);
  nextBtn.textContent=stage===0?'Start ➜':'Next ➜';
  $('#stageLive').textContent=stageNames[stage];
}
function goTo(n,focus=true){
  n=Math.max(0,Math.min(TOTAL-1,n));
  stages.forEach((s,i)=>s.classList.toggle('active',i===n));
  stage=n;refreshChrome();
  const st=stages[n];st.scrollTop=0;
  if(focus){const h=st.querySelector('h1,h2');if(h)h.focus({preventScroll:true});}
  if(n===7){fillSlot(7);startFireworks();}
}
function completeStage(i,toast,icon,slot){
  if(done[i])return;
  done[i]=true;
  const card=$('#card'+i);if(card)card.classList.add('unlocked');
  if(slot!==undefined)fillSlot(slot);
  showToast(toast,icon);levelSnd();shake();
  refreshChrome();
}
backBtn.addEventListener('click',()=>{clickSnd();goTo(stage-1);});
nextBtn.addEventListener('click',()=>{if(done[stage]&&stage<TOTAL-1){popSnd();goTo(stage+1);}});
$('#startBtn').addEventListener('click',e=>{burstAt(e.currentTarget,[TEX.diamond,TEX.experience_bottle,TEX.nether_star],16);levelSnd();goTo(1);});
document.addEventListener('keydown',e=>{
  if(document.body.classList.contains('explore'))return;
  if(e.key==='ArrowRight'&&done[stage]&&stage<TOTAL-1)goTo(stage+1);
  else if(e.key==='ArrowLeft'&&stage>0)goTo(stage-1);
  else if((e.key==='f'||e.key==='F')&&stage===7&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))appreciate(null);
});
/* splash rotator */
const splashes=['Best friend ever!','Friends since 2025!','Gave a whole Minecraft account!','Grow a Garden duo!','Birthday Robux legend!','Press Start, AJthenewgamer!','100% legendary!','Also try Terraria!'];
let splashI=0;setInterval(()=>{splashI=(splashI+1)%splashes.length;$('#splash').textContent=splashes[splashI];},2600);
/* ---------- stage 1 totem ---------- */
let totemTaps=0;
$('#totemBtn').addEventListener('click',e=>{
  const btn=e.currentTarget;btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop');
  burstAt(btn,[TEX.gui_heart_full,TEX.totem_of_undying],7);tone(520+totemTaps*70,.1);
  if(totemTaps<5)totemTaps++;
  $('#totemMeter').style.width=(totemTaps/5*100)+'%';
  $('#totemCount').textContent=totemTaps>=5?'Friendship fully charged! ❤️':totemTaps+' / 5 taps';
  if(totemTaps>=5){orbsToBar(btn);completeStage(1,'Friends Since 2025',TEX.totem_of_undying,1);}
});
/* ---------- stage 2 garden ---------- */
let plantStage=0;
const plantLabels=['Seed planted… tap to water! 0 / 5','Sprouting! 1 / 5','Growing taller! 2 / 5','Leaves everywhere! 3 / 5','Almost blooming… 4 / 5','FULL BLOOM! 🌸 5 / 5'];
$('#plantBtn').addEventListener('click',e=>{
  const btn=e.currentTarget;btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop');
  burstAt(btn,[TEX.wheat_seeds,TEX.poppy,TEX.dandelion],7);tone(440+plantStage*80,.11,'triangle',.06);
  if(plantStage<5)plantStage++;
  const plant=$('#plant');
  plant.style.transform=`scale(${0.62+plantStage*0.16})`;
  if(plantStage>=3)$('#plantImg').src=TEX.oak_leaves;
  if(plantStage>=5)plant.classList.add('bloomed');
  $('#plantMeter').style.width=(plantStage/5*100)+'%';
  $('#plantCount').textContent=plantLabels[plantStage];
  if(plantStage>=5){orbsToBar(btn);completeStage(2,'Grow a Garden Duo',TEX.wheat_seeds,2);}
});
/* ---------- stage 3 cake ---------- */
let cakeTaps=0;
$('#cakeBtn').addEventListener('click',e=>{
  const btn=e.currentTarget;btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop');
  tone(380+cakeTaps*60,.1);burstAt(btn,[TEX.cake,TEX.emerald],6);
  if(cakeTaps<6)cakeTaps++;
  $('#cakeMeter').style.width=(cakeTaps/6*100)+'%';
  $('#cakeCount').textContent=cakeTaps>=6?'🎉 ROBUX RAIN! Happy birthday!':cakeTaps+' / 6 taps'+(cakeTaps>=4?' — it’s cracking…':'');
  if(cakeTaps>=6&&!done[3]){coinRain();orbsToBar(btn);completeStage(3,'Birthday Robux',TEX.cake,3);}
});
/* ---------- stage 4 mining ---------- */
const blockTypes=['stone','dirt','diamond_ore','stone','cobblestone','grass_block_side','stone','oak_log','diamond_ore','gravel','stone','glowstone'];
let diamondsFound=0;
const blocksEl=$('#blocks');
blockTypes.forEach(name=>{
  const b=document.createElement('button');b.type='button';b.className='block';
  b.style.backgroundImage=`url(${TEX[name]})`;
  b.setAttribute('aria-label','Mine this block');
  b.addEventListener('click',e=>{
    if(b.classList.contains('broken')||b.classList.contains('cracking'))return;
    b.classList.add('cracking');tone(170+Math.random()*70,.09,'square',.05);
    setTimeout(()=>{
      b.classList.remove('cracking');b.classList.add('broken');
      burst(e.clientX,e.clientY,[TEX[name]],8);
      if(name==='diamond_ore'){
        b.classList.add('found-diamond');diamondsFound++;
        burst(e.clientX,e.clientY,[TEX.diamond],14);popSnd();
        $('#mineCount').textContent=diamondsFound>=2?'💎💎 Both diamonds found!':'Diamonds found: '+diamondsFound+' / 2 — one more!';
        if(diamondsFound>=2){orbsToBar(b);completeStage(4,'A Minecraft Account',TEX.diamond_pickaxe,4);}
      }else tone(240,.08);
    },reduced?30:320);
  });
  blocksEl.appendChild(b);
});
/* ---------- stage 5 crafting ---------- */
const ingredients=[
  ['wheat_seeds','Grow a Garden seeds'],['cake','Birthday cake'],['diamond_pickaxe','Minecraft account pickaxe'],
  ['golden_apple','Golden heart'],['diamond','Diamond friend'],['emerald','Emerald generosity'],
  ['totem_of_undying','Totem: always there'],['nether_star','Nether star: legendary'],['ender_pearl','Ender pearl: always shows up']];
const grid=$('#craftGrid'),tray=$('#tray');
ingredients.forEach(([img,label],i)=>{
  const cell=document.createElement('div');cell.className='craft-cell'+(i===4?' center-cell':'');
  cell.title=label;cell.innerHTML=`<img src="${TEX[img]}" alt="${label}">`;grid.appendChild(cell);
  const btn=document.createElement('button');btn.type='button';btn.className='ingredient';
  btn.setAttribute('aria-label','Place '+label);btn.title=label;
  btn.innerHTML=`<img src="${TEX[img]}" alt="">`;
  btn.addEventListener('click',()=>{
    if(btn.classList.contains('used'))return;
    btn.classList.add('used');btn.disabled=true;
    cell.classList.add('filled');popSnd();burstAt(cell,[TEX[img]],6);
    const placed=$$('.craft-cell.filled').length;
    $('#craftCount').textContent=placed>=9?'All ingredients in! Tap AJthenewgamer to craft! ✨':'Ingredients placed: '+placed+' / 9';
    if(placed>=9){const r=$('#craftResult');r.disabled=false;r.classList.add('ready');showToast('Recipe Ready!',TEX.crafting_table_side);}
  });
  tray.appendChild(btn);
});
$('#craftResult').addEventListener('click',e=>{
  const r=e.currentTarget;
  if(r.disabled||done[5])return;
  r.classList.remove('ready');r.classList.add('crafted');
  burstAt(r,[TEX.nether_star,TEX.diamond,TEX.golden_apple],22);coinRain();orbsToBar(r);
  $('#craftCount').textContent='✨ Crafted: 1x AJthenewgamer (Legendary Friend, Unbreakable) ✨';
  completeStage(5,'And So Much More',TEX.nether_star,5);fillSlot(8);
});
/* ---------- stage 6 letter ---------- */
let letterOpened=false;
$('#bookBtn').addEventListener('click',e=>{
  if(letterOpened)return;letterOpened=true;
  const btn=e.currentTarget;burstAt(btn,[TEX.writable_book,TEX.gui_heart_full],14);popSnd();
  btn.style.display='none';
  const letter=$('#letter');letter.hidden=false;
  const lines=$$('.letter-line');
  $('#letterCount').textContent='Reading…';
  lines.forEach((line,i)=>{
    setTimeout(()=>{
      line.classList.add('show');tone(600+i*40,.07,'triangle',.035);
      line.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
      if(i===lines.length-1){
        $('#letterCount').textContent='💌 Letter read. One chapter left…';
        orbsToBar(letter);completeStage(6,'A Letter For You',TEX.writable_book,6);
      }
    },reduced?0:650*(i+1));
  });
});
/* ---------- finale ---------- */
let xp=0;
function appreciate(e){
  xp++;
  const btn=$('#appreciateBtn');
  if(e)burst(e.clientX,e.clientY,[TEX.experience_bottle,TEX.gui_heart_full,TEX.diamond],12);
  else burstAt(btn,[TEX.experience_bottle,TEX.gui_heart_full],12);
  tone(700+Math.min(xp,20)*25,.1);
  $('#xpCounter').textContent='Appreciation XP: '+xp+(xp>=50?' — MAX LEVEL FRIEND! 🏆':xp>=25?' — legendary!':xp>=10?' — keep going!':'');
  if(xp===10)showToast('Appreciation x10',TEX.golden_apple);
  if(xp===25){showToast('Appreciation x25 — Legendary!',TEX.nether_star);coinRain();}
  if(xp===50){showToast('Appreciation x50 — MAX LEVEL FRIEND!',TEX.totem_of_undying);startFireworks(true);levelSnd();}
}
$('#appreciateBtn').addEventListener('click',appreciate);
$('#copyBtn').addEventListener('click',async e=>{
  const url='https://gabzymm.github.io/Ajthenewgamer/';
  try{await navigator.clipboard.writeText(url);e.currentTarget.textContent='✅ Link copied!';}
  catch(err){e.currentTarget.textContent=url;}
  popSnd();setTimeout(()=>e.currentTarget.textContent='🔗 Copy site link',2600);
});
$('#replayBtn').addEventListener('click',()=>location.reload());
$('#exploreBtn').addEventListener('click',()=>{
  document.body.classList.remove('quest-mode');document.body.classList.add('explore');
  $('#returnQuestBtn').hidden=false;stopFireworks();window.scrollTo(0,0);
  showToast('Free Explore Unlocked!',TEX.filled_map);levelSnd();
});
$('#returnQuestBtn').addEventListener('click',()=>{
  document.body.classList.add('quest-mode');document.body.classList.remove('explore');
  $('#returnQuestBtn').hidden=true;goTo(7);
});
/* fireworks */
const fw=$('#fireworks'),fwCtx=fw.getContext('2d');let fwParts=[],fwRunning=false,fwUntil=0;
function sizeFw(){fw.width=innerWidth;fw.height=innerHeight;}
addEventListener('resize',sizeFw);sizeFw();
function launchFw(){
  const x=Math.random()*fw.width,y=fw.height*(.18+Math.random()*.35);
  const colors=['#ffff55','#6ff3ff','#ff6b9d','#7dff2a','#c792ff','#ffb74d'];
  const col=colors[Math.floor(Math.random()*colors.length)];
  for(let i=0;i<(reduced?14:56);i++){
    const a=Math.random()*Math.PI*2,sp=1.6+Math.random()*4.4;
    fwParts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,col});
  }
  tone(180,.25,'triangle',.03);
}
function fwLoop(){
  if(!fwRunning)return;
  fwCtx.clearRect(0,0,fw.width,fw.height);
  if(Date.now()<fwUntil&&Math.random()<.16)launchFw();
  fwParts=fwParts.filter(p=>p.life>0);
  fwParts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.life-=.013;
    fwCtx.globalAlpha=Math.max(p.life,0);fwCtx.fillStyle=p.col;
    fwCtx.fillRect(p.x,p.y,5,5);});
  fwCtx.globalAlpha=1;
  if(fwParts.length||Date.now()<fwUntil)requestAnimationFrame(fwLoop);
  else{fwRunning=false;fwCtx.clearRect(0,0,fw.width,fw.height);}
}
function startFireworks(big){
  fwUntil=Date.now()+(big?7000:5200);
  for(let i=0;i<4;i++)setTimeout(launchFw,i*260);
  if(!fwRunning){fwRunning=true;requestAnimationFrame(fwLoop);}
}
function stopFireworks(){fwUntil=0;fwParts=[];fwRunning=false;fwCtx.clearRect(0,0,fw.width,fw.height);}
/* chrome toggles */
$('#dayNight').addEventListener('click',e=>{
  const night=document.body.classList.toggle('night');
  e.currentTarget.textContent=night?'☀️ Day':'🌙 Night';
  e.currentTarget.setAttribute('aria-pressed',night);clickSnd();
  if(night)showToast('Night falls… watch for creeper eyes 👀',TEX.torch);
});
$('#muteBtn').addEventListener('click',e=>{
  muted=!muted;e.currentTarget.textContent=muted?'🔇':'🔊';
  e.currentTarget.setAttribute('aria-pressed',muted);
  if(!muted)clickSnd();
});
refreshChrome();
setTimeout(()=>showToast('Quest Loaded: Thank AJthenewgamer',TEX.diamond_pickaxe),700);
