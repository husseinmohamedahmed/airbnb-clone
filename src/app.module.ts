import { Module } from '@nestjs/common';
import { CoreModule } from './core.module';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { CustomExceptionFilter } from './common/errors-handling/filters/custom-exception.filter';
import { AuthModule } from './auth/auth.module';
import { CountryModule } from './country/country.module';
import { CitiesModule } from './cities/cities.module';
import { CurrencyModule } from './currency/currency.module';
import { UnitCategoryModule } from './unit-category/unit-category.module';
import { AppSettingsModule } from './app-settings/app-settings.module';
import { SystemAdminsModule } from './system-admins/system-admins.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/guards/auth_guard.guard';
import { AuthorizeGuard } from './auth/guards/authorize.guard';
import { UsersModule } from './users/users.module';
import { TransformResponseInterceptor } from './common/interceptors/transform-response/transform-response.interceptor';
@Module({
  imports: [
    CoreModule,
    AuthModule,
    CountryModule,
    CitiesModule,
    CurrencyModule,
    UsersModule,
    SystemAdminsModule,
    UnitCategoryModule,
    AppSettingsModule,
    SystemAdminsModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: CustomExceptionFilter },
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: AuthorizeGuard },
    { provide: APP_INTERCEPTOR, useClass:TransformResponseInterceptor}
  ],
})
export class AppModule {}
