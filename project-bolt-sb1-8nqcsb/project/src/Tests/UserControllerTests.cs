using Xunit;
using FluentValidation;
using Moq;
using System.Threading;
using System.Threading.Tasks;

namespace YourNamespace.Tests
{
    public class UserControllerTests
    {
        private readonly UserController _userController;
        private readonly Mock<IUserService> _userServiceMock;
        private readonly Mock<IValidator<UserRequestModel>> _validatorMock;

        public UserControllerTests()
        {
            _userServiceMock = new Mock<IUserService>();
            _validatorMock = new Mock<IValidator<UserRequestModel>>();
            _userController = new UserController(_userServiceMock.Object, _validatorMock.Object);
        }

        [Fact]
        public async Task Register_ThrowsValidationException_WhenModelIsInvalid()
        {
            // Arrange
            var invalidModel = new UserRequestModel
            {
                Email = string.Empty,
                Name = string.Empty,
                Password = "password123",
                ConfirmPassword = string.Empty
            };

            _validatorMock
                .Setup(x => x.ValidateAndThrowAsync(
                    It.IsAny<UserRequestModel>(),
                    It.IsAny<CancellationToken>()))
                .ThrowsAsync(new ValidationException("Validation failed", new[]
                {
                    new ValidationFailure("Email", "Email is required")
                }));

            // Act & Assert
            var exception = await Assert.ThrowsAsync<ValidationException>(
                () => _userController.Register(invalidModel, CancellationToken.None)
            );

            // Additional assertions
            Assert.NotNull(exception);
            Assert.Contains(exception.Errors, error => 
                error.PropertyName == "Email" && 
                error.ErrorMessage == "Email is required"
            );

            // Verify validator was called
            _validatorMock.Verify(
                x => x.ValidateAndThrowAsync(
                    It.IsAny<UserRequestModel>(),
                    It.IsAny<CancellationToken>()),
                Times.Once
            );

            // Verify service was not called due to validation failure
            _userServiceMock.Verify(
                x => x.RegisterUser(
                    It.IsAny<UserRequestModel>(),
                    It.IsAny<CancellationToken>()),
                Times.Never
            );
        }
    }
}