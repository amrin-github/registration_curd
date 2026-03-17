from rest_framework import serializers

from new_app.models import User


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ("username", "password", "email", "is_admin", "is_customer")

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email"),
            password=validated_data["password"],
            is_admin=validated_data.get("is_admin",False),
            is_customer=validated_data.get("is_customer",False)
        )
        return user