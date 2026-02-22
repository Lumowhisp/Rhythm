#include "node.h"

Node::Node(Song s) : data(s) {
    prev = NULL;
    next = NULL;
}