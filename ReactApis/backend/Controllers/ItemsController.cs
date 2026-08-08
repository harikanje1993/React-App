using Microsoft.AspNetCore.Mvc;
using ReactApis.Api.Models;

namespace ReactApis.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ItemsController : ControllerBase
    {
        private static readonly List<Item> Items = new()
        {
            new Item { Id = 1, Name = "Sample Item", Description = "This is a sample item." }
        };

        [HttpGet]
        public ActionResult<IEnumerable<Item>> Get()
        {
            return Ok(Items);
        }

        [HttpGet("{id}")]
        public ActionResult<Item> Get(int id)
        {
            var item = Items.FirstOrDefault(x => x.Id == id);
            return item is null ? NotFound() : Ok(item);
        }

        [HttpPost]
        public ActionResult<Item> Create(Item item)
        {
            item.Id = Items.Any() ? Items.Max(x => x.Id) + 1 : 1;
            Items.Add(item);
            return CreatedAtAction(nameof(Get), new { id = item.Id }, item);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, Item update)
        {
            var item = Items.FirstOrDefault(x => x.Id == id);
            if (item is null)
            {
                return NotFound();
            }

            item.Name = update.Name;
            item.Description = update.Description;
            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var item = Items.FirstOrDefault(x => x.Id == id);
            if (item is null)
            {
                return NotFound();
            }

            Items.Remove(item);
            return NoContent();
        }
    }
}
