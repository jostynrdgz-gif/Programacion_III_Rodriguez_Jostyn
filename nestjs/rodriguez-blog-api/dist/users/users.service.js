"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = __importStar(require("bcrypt"));
const user_entity_1 = require("./user.entity");
const RONDAS_BCRYPT = 10;
let UsersService = class UsersService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async create(dto) {
        const email = dto.email.trim().toLowerCase();
        const username = dto.username.trim();
        const existente = await this.userRepository.findOne({
            where: [{ email }, { username }],
        });
        if (existente) {
            throw new common_1.ConflictException(existente.email === email
                ? 'Ya existe un usuario con ese correo'
                : 'Ese nombre de usuario ya está tomado');
        }
        const user = this.userRepository.create({
            username,
            email,
            password: await bcrypt.hash(dto.password, RONDAS_BCRYPT),
            role: dto.role ?? 'user',
            isActive: dto.isActive ?? true,
        });
        const guardado = await this.userRepository.save(user);
        delete guardado.password;
        return guardado;
    }
    async findAll() {
        return this.userRepository.find({ order: { createdAt: 'DESC' } });
    }
    async findOne(id) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new common_1.NotFoundException(`No existe un usuario con el id ${id}`);
        }
        return user;
    }
    async findByEmailWithPassword(email) {
        return this.userRepository
            .createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', { email: email.trim().toLowerCase() })
            .getOne();
    }
    async update(id, dto) {
        const user = await this.findOne(id);
        if (dto.email) {
            const email = dto.email.trim().toLowerCase();
            const ocupado = await this.userRepository.findOne({ where: { email } });
            if (ocupado && ocupado.id !== id) {
                throw new common_1.ConflictException('Ya existe un usuario con ese correo');
            }
            user.email = email;
        }
        if (dto.username) {
            const username = dto.username.trim();
            const ocupado = await this.userRepository.findOne({ where: { username } });
            if (ocupado && ocupado.id !== id) {
                throw new common_1.ConflictException('Ese nombre de usuario ya está tomado');
            }
            user.username = username;
        }
        if (dto.password) {
            user.password = await bcrypt.hash(dto.password, RONDAS_BCRYPT);
        }
        if (dto.role !== undefined)
            user.role = dto.role;
        if (dto.isActive !== undefined)
            user.isActive = dto.isActive;
        const guardado = await this.userRepository.save(user);
        delete guardado.password;
        return guardado;
    }
    async remove(id) {
        const user = await this.findOne(id);
        await this.userRepository.remove(user);
    }
    async desactivar(id) {
        const user = await this.findOne(id);
        user.isActive = false;
        return this.userRepository.save(user);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map