using FluentValidation;
using Microsoft.AspNetCore.Mvc;

namespace YourNamespace.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IValidator<UserRequestModel> _validator;

        public UserController(IUserService userService, IValidator<UserRequestModel> validator)
        {
            _userService = userService ?? throw new ArgumentNullException(nameof(userService));
            _validator = validator ?? throw new ArgumentNullException(nameof(validator));
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(UserRequestModel model, CancellationToken cancellationToken)
        {
            await _validator.ValidateAndThrowAsync(model, cancellationToken);
            var result = await _userService.RegisterUser(model, cancellationToken);
            return Ok(result);
        }
    }
}