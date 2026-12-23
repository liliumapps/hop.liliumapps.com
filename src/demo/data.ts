// The made-up workspace the demo runs on: the same one as in hop's own
// screenshots. A diff line is [kind, old line, new line, code].
export type DiffLine = [" " | "+" | "-" | "@", number | null, number | null, string]
export interface ChangedFile { st: "M" | "?"; name: string; add: number; del: number; staged?: boolean; diff: DiffLine[] }
export interface Repo {
  name: string; folder: string; branch: string; age: string; about: string
  up?: number; down?: number; stash?: number; main?: string
  files: ChangedFile[]; log: [string, string, string][]; tree: string[]
}

export const seed = (): Repo[] => [
  {
    name: "api", folder: "shop", branch: "main", age: "4m",
    about: "The cart and checkout service behind the shop. It keeps carts, adds up prices, and turns them into orders.",
    files: [
      {
        st: "M", name: "cart.go", add: 9, del: 2, diff: [
          [" ", 18, 18, "func (c *Cart) Add(it Item) {"],
          ["+", null, 19, "    // Merge with a line that is already there."],
          ["+", null, 20, "    for i := range c.Items {"],
          ["+", null, 21, "        if c.Items[i].Name == it.Name {"],
          ["+", null, 22, "            c.Items[i].Count += it.Count"],
          ["+", null, 23, "            return"],
          ["+", null, 24, "        }"],
          ["+", null, 25, "    }"],
          [" ", 19, 26, "    c.Items = append(c.Items, it)"],
          [" ", 20, 27, "}"],
          ["@", null, null, "func (c *Cart) Total() int · line 33"],
          [" ", 25, 32, "    for _, it := range c.Items {"],
          ["-", 26, null, "        sum += it.Price"],
          ["+", null, 33, "        sum += it.Price * it.Count"],
          [" ", 27, 34, "    }"],
          ["@", null, null, "func (c *Cart) Checkout() error · line 41"],
          [" ", 33, 40, "    if len(c.Items) == 0 {"],
          ["-", 34, null, '        return errors.New("empty cart")'],
          ["+", null, 41, '        return errors.New("the cart is empty")'],
          [" ", 35, 42, "    }"],
        ],
      },
      {
        st: "?", name: "cart_test.go", add: 12, del: 0, diff: [
          ["+", null, 1, "package cart"],
          ["+", null, 2, ""],
          ["+", null, 3, 'import "testing"'],
          ["+", null, 4, ""],
          ["+", null, 5, "func TestTotal(t *testing.T) {"],
          ["+", null, 6, "    c := &Cart{}"],
          ["+", null, 7, '    c.Add(Item{Name: "tea", Price: 4, Count: 2})'],
          ["+", null, 8, '    c.Add(Item{Name: "tea", Price: 4, Count: 1})'],
          ["+", null, 9, "    if c.Total() != 12 {"],
          ["+", null, 10, "        t.Fatal(c.Total())"],
          ["+", null, 11, "    }"],
          ["+", null, 12, "}"],
        ],
      },
      {
        st: "M", name: "README.md", add: 1, del: 1, staged: true, diff: [
          [" ", 1, 1, "# api"],
          [" ", 2, 2, ""],
          ["-", 3, null, "The cart service."],
          ["+", null, 3, "The cart and checkout service behind the shop."],
        ],
      },
    ],
    log: [["a4c162d", "Add the cart", "3h"], ["91be07f", "Start api", "9d"]],
    tree: ["cart.go", "cart_test.go", "go.mod", "README.md"],
  },
  {
    name: "api-discounts", folder: "shop", branch: "agent/discounts", age: "13m", main: "api",
    about: "A worktree of api, where an agent is adding discount codes.",
    files: [
      { st: "?", name: "discount.go", add: 7, del: 0, diff: [
        ["+", null, 1, "package cart"], ["+", null, 2, ""],
        ["+", null, 3, "// Discount takes percent off the total."],
        ["+", null, 4, "func (c *Cart) Discount(percent int) int {"],
        ["+", null, 5, "    sum := c.Total()"],
        ["+", null, 6, "    return sum - sum*percent/100"], ["+", null, 7, "}"]] },
      { st: "M", name: "cart.go", add: 1, del: 0, diff: [
        [" ", 9, 9, "type Cart struct {"], [" ", 10, 10, "    Items []Item"],
        ["+", null, 11, "    Code  string"], [" ", 11, 12, "}"]] },
    ],
    log: [["5f0c3aa", "Read discount codes", "13m"], ["a4c162d", "Add the cart", "3h"]],
    tree: ["cart.go", "discount.go", "go.mod", "README.md"],
  },
  {
    name: "web", folder: "shop", branch: "feat/checkout", age: "6h",
    about: "The storefront: product pages, the cart, and checkout.",
    files: [{ st: "M", name: "checkout.ts", add: 1, del: 1, diff: [
      [" ", 12, 12, "export async function pay(cart: Cart) {"],
      ["-", 13, null, '    return post("/orders", cart)'],
      ["+", null, 13, '    return post("/checkout", cart)'], [" ", 14, 14, "}"]] }],
    log: [["c03d9e1", "Add the checkout page", "6h"], ["77aa210", "Show the cart", "2d"]],
    tree: ["cart.ts", "checkout.ts", "package.json", "README.md"],
  },
  {
    name: "gateway", folder: "platform", branch: "main", age: "20h", up: 1, down: 1,
    about: "Routes every request to the right service.",
    files: [
      { st: "M", name: "routes.yaml", add: 2, del: 0, diff: [
        [" ", 4, 4, "routes:"], [" ", 5, 5, "  - path: /cart"], ["+", null, 6, "  - path: /checkout"], ["+", null, 7, "    service: api"]] },
      { st: "M", name: "limits.yaml", add: 1, del: 1, diff: [
        [" ", 1, 1, "limits:"], ["-", 2, null, "  perMinute: 60"], ["+", null, 2, "  perMinute: 120"]] },
    ],
    log: [["e81f4c2", "Limit requests", "20h"], ["0b7d3f9", "Route the cart", "4d"]],
    tree: ["limits.yaml", "routes.yaml", "README.md"],
  },
  { name: "api-receipts", folder: "shop", branch: "agent/receipts", age: "13m", main: "api", about: "A worktree of api, where an agent added receipts.", files: [], log: [["d2290be", "Send a receipt", "13m"], ["a4c162d", "Add the cart", "3h"]], tree: ["cart.go", "receipt.go", "go.mod", "README.md"] },
  { name: "mobile", folder: "shop", branch: "main", age: "5d", about: "The shop on phones.", files: [], log: [["18cc0fa", "Open orders offline", "5d"]], tree: ["App.tsx", "package.json", "README.md"] },
  { name: "deploy", folder: "tools", branch: "main", age: "3w", about: "Scripts that ship every service.", files: [], log: [["64ab9d0", "Ship one service at a time", "3w"]], tree: ["deploy.sh", "README.md"] },
  { name: "lint", folder: "tools", branch: "main", age: "3w", stash: 1, about: "The rules every repo shares.", files: [], log: [["2fe1077", "Sort imports", "3w"]], tree: ["rules.toml", "README.md"] },
]
