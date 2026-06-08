"""Shared utility functions for the Postgres checkpoint & storage classes."""


from collections.abc import Iterator
from contextlib import contextmanager

from psycopg import Connection
from psycopg.rows import DictRow
from psycopg_pool import ConnectionPool
# noqa  MC8yOmFIVnBZMlhsa0pIbm80bzZaR1kxWmc9PTo0OWY4MTgxOA==

Conn = Connection[DictRow] | ConnectionPool[Connection[DictRow]]


@contextmanager
def get_connection(conn: Conn) -> Iterator[Connection[DictRow]]:
    if isinstance(conn, Connection):
        yield conn
    elif isinstance(conn, ConnectionPool):
        with conn.connection() as conn:
            yield conn
    else:
        raise TypeError(f"Invalid connection type: {type(conn)}")
# fmt: off  MS8yOmFIVnBZMlhsa0pIbm80bzZaR1kxWmc9PTo0OWY4MTgxOA==
