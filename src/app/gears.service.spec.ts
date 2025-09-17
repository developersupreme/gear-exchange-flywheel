import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { GearService, GearList } from './gears.service';

describe('GearService', () => {
  let service: GearService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GearService],
    });
    service = TestBed.inject(GearService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch and return gear with versions', () => {
    const mockGears = [
        [
            {
                "name": "gear_builder",
                "author": "",
                "command": "",
                "custom": {"flywheel": {"suite": ""}},
                "description": "",
                "label": "",
                "license": "",
                "maintainer": "",
                "source": "",
                "url": "",
                "version": "1.0.0",
                "exchange-path": "",
                "git-commit-created": "",
                "latest": true,
            },
            {
                "name": "gear_builder",
                "author": "",
                "command": "",
                "custom": {"flywheel": {"suite": ""}},
                "description": "",
                "label": "",
                "license": "",
                "maintainer": "",
                "source": "",
                "url": "",
                "version": "0.9.0",
                "exchange-path": "",
                "git-commit-created": "",
                "latest": true,
            },
        ],
        [
            {
                "name": "test",
                "author": "",
                "command": "",
                "custom": {"flywheel": {"suite": ""}},
                "description": "",
                "label": "",
                "license": "",
                "maintainer": "",
                "source": "",
                "url": "",
                "version": "1.0.0",
                "exchange-path": "",
                "git-commit-created": "",
                "latest": true,
            },
            {
                "name": "test",
                "author": "",
                "command": "",
                "custom": {"flywheel": {"suite": ""}},
                "description": "",
                "label": "",
                "license": "",
                "maintainer": "",
                "source": "",
                "url": "",
                "version": "0.9.0",
                "exchange-path": "",
                "git-commit-created": "",
                "latest": true,
            },
        ]
    ];

    const expectedOutput: GearList = [
      {
        "name": "gear_builder",
        "author": "",
        "command": "",
        "custom": {"flywheel": {"suite": ""}},
        "description": "",
        "label": "",
        "license": "",
        "maintainer": "",
        "source": "",
        "url": "",
        "version": "1.0.0",
        "exchange-path": "",
        "git-commit-created": "",
        "latest": true,
        "versions": ["1.0.0", "0.9.0"]
      },
      {
        "name": "test",
        "author": "",
        "command": "",
        "custom": {"flywheel": {"suite": ""}},
        "description": "",
        "label": "",
        "license": "",
        "maintainer": "",
        "source": "",
        "url": "",
        "version": "1.0.0",
        "exchange-path": "",
        "git-commit-created": "",
        "latest": true,
        "versions": ["1.0.0", "0.9.0"]
      },
    ];

    service.getGearWithVersions().subscribe((gears) => {
      expect(gears).toEqual(expectedOutput);
    });

    const req = httpMock.expectOne('/path/to/your/gear.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockGears);
  });
});