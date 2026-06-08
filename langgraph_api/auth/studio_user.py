
from langgraph_sdk.auth.types import StudioUser as StudioUserBase
from starlette.authentication import BaseUser

# noqa  MC8yOmFIVnBZMlhsa0pIbm80bzZhV1ZSYkE9PToyNTliMWQ5NQ==

class StudioUser(StudioUserBase, BaseUser):
    """StudioUser class."""

    def dict(self):
        return {
            "kind": "StudioUser",
            "is_authenticated": self.is_authenticated,
            "display_name": self.display_name,
            "identity": self.identity,
            "permissions": self.permissions,
        }
# fmt: off  MS8yOmFIVnBZMlhsa0pIbm80bzZhV1ZSYkE9PToyNTliMWQ5NQ==
